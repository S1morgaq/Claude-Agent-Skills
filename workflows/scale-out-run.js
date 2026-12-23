export const meta = {
  name: 'scale-out-run',
  description: 'Bağımsız görevleri en çok 100 uzman ajana dağıtır ve yazılan kodu gruplar halinde denetler',
  whenToUse: '10 parçadan fazla bağımsız iş olduğunda, scale-out skill üzerinden',
  phases: [{ title: 'Uygula' }, { title: 'Denetle' }],
}

const MAX_AGENTS = 100
const APPROVAL_THRESHOLD = 20
const REVIEW_BATCH = 10
// .claude/agents/*.md dosyalarındaki model alanlarıyla aynı tutulmalı
const MODELS = {
  architect: 'opus',
  debugger: 'opus',
  implementer: 'sonnet',
  'code-reviewer': 'sonnet',
  explorer: 'haiku',
}
const WRITERS = ['implementer', 'debugger']

const RESULT = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['done', 'partial', 'blocked'] },
    summary: { type: 'string' },
    changedFiles: { type: 'array', items: { type: 'string' } },
    tests: { type: 'string', description: 'Çalıştırılan komut ve sonucu; çalıştırılmadıysa nedeni' },
    workdir: { type: 'string', description: 'Çalışılan klasörün tam yolu, biliniyorsa' },
  },
  required: ['status', 'summary'],
}

const REVIEW = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          taskId: { type: 'string' },
          severity: { type: 'string', enum: ['kritik', 'önemli', 'küçük'] },
          location: { type: 'string' },
          issue: { type: 'string' },
          fix: { type: 'string' },
        },
        required: ['taskId', 'severity', 'location', 'issue'],
      },
    },
  },
  required: ['findings'],
}

const input = (typeof args === 'string' ? JSON.parse(args) : args) || {}
const isolate = input.isolate === true
if (!Array.isArray(input.tasks) || input.tasks.length === 0) {
  throw new Error('args.tasks boş olmayan bir dizi olmalı')
}

const tasks = input.tasks.map((t, i) => ({
  id: String(t.id || `parca-${i + 1}`),
  agent: t.agent || 'implementer',
  prompt: t.prompt,
  files: t.files || [],
}))
const isWriter = t => WRITERS.includes(t.agent)
const normalize = f => f.replace(/\\/g, '/').replace(/^\.\//, '').toLowerCase()

const ids = new Set()
const owners = new Map()
for (const t of tasks) {
  if (!t.prompt) throw new Error(`${t.id}: prompt eksik`)
  if (!Object.hasOwn(MODELS, t.agent)) throw new Error(`${t.id}: bilinmeyen ajan "${t.agent}"`)
  if (ids.has(t.id)) throw new Error(`Yinelenen görev kimliği: ${t.id}`)
  ids.add(t.id)
  if (!isWriter(t)) continue
  if (t.files.length === 0) throw new Error(`${t.id}: yazan ajan için files zorunlu`)
  for (const f of t.files.map(normalize)) {
    if (owners.has(f) && owners.get(f) !== t.id) {
      throw new Error(`Dosya çakışması: ${f} (${owners.get(f)} ve ${t.id})`)
    }
    owners.set(f, t.id)
  }
}

const review = input.review !== false
const reviewerCount = review ? Math.ceil(tasks.filter(isWriter).length / REVIEW_BATCH) : 0
const total = tasks.length + reviewerCount
if (total > MAX_AGENTS) throw new Error(`${total} ajan gerekiyor, üst sınır ${MAX_AGENTS}. Parçaları grupla.`)
if (total > APPROVAL_THRESHOLD && input.approved !== true) {
  throw new Error(`${total} ajan gerekiyor. Kullanıcı onayı al, sonra approved: true ile çalıştır.`)
}

log(`${tasks.length} görev, ${reviewerCount} denetçi`)

phase('Uygula')
const outcomes = await parallel(tasks.map(t => () => {
  const scope = isWriter(t) ? `\n\nYalnızca şu dosyalara yaz:\n${t.files.map(f => `- ${f}`).join('\n')}` : ''
  const opts = { label: `${t.agent}:${t.id}`, phase: 'Uygula', agentType: t.agent, model: MODELS[t.agent], schema: RESULT }
  if (isolate && isWriter(t)) opts.isolation = 'worktree'
  return agent(t.prompt + scope, opts).catch(e => ({ status: 'failed', summary: e.message }))
}))

const results = tasks.map((t, i) => ({ id: t.id, agent: t.agent, files: t.files, ...(outcomes[i] || { status: 'failed', summary: 'Ajan sonuç döndürmedi' }) }))
const failed = results.filter(r => r.status === 'failed' || r.status === 'blocked').map(r => r.id)

// Başarısız yazan ajanlar da yarım değişiklik bırakmış olabilir; hepsi denetlenir.
const written = review
  ? results.map((r, i) => ({ ...r, prompt: tasks[i].prompt })).filter(isWriter)
  : []
const batches = []
for (let i = 0; i < written.length; i += REVIEW_BATCH) batches.push(written.slice(i, i + REVIEW_BATCH))

if (batches.length) phase('Denetle')
const reviews = await parallel(batches.map((batch, i) => () =>
  agent(
    `Şu görevlerin değişikliklerini, prompt alanındaki istenen davranışa göre denetle. Bulgularda taskId alanına görevin id değerini yaz. ` +
    `workdir verilmişse dosyaları o klasörde oku. Ajan özetlerine güvenme, kodu oku.\n\n${JSON.stringify(batch, null, 2)}`,
    { label: `denetim:${i + 1}`, phase: 'Denetle', agentType: 'code-reviewer', model: MODELS['code-reviewer'], schema: REVIEW },
  )))

const unreviewed = batches.flatMap((b, i) => (reviews[i] ? [] : b.map(r => r.id)))
if (failed.length) log(`Tamamlanmayan görevler: ${failed.join(', ')}`)
if (unreviewed.length) log(`Denetlenemeyen görevler: ${unreviewed.join(', ')}`)

return {
  agentsUsed: tasks.length + batches.length,
  results,
  findings: reviews.filter(Boolean).flatMap(r => r.findings),
  failed,
  unreviewed,
}
