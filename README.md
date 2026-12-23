<div align="center">

<img src="assets/banner.svg" width="100%" alt="Claude Agent Skills: 5 ajan, 10 skill, 3 model"/>

[![Claude Code](https://img.shields.io/badge/CLAUDE%20CODE-Ajan%20ve%20Skill-312e81?style=for-the-badge)](https://code.claude.com/docs)
[![Ajan](https://img.shields.io/badge/AJAN-5-0e7490?style=for-the-badge)](#01--ajanlar)
[![Skill](https://img.shields.io/badge/SKILL-10-0891b2?style=for-the-badge)](#02--skilller)
[![S1MORG](https://img.shields.io/badge/PROFİL-S1MORG-111827?style=for-the-badge&logo=github&logoColor=white)](https://github.com/S1morgaq)

**Claude Code için model yönlendirmeli ajan ve skill paketi.**<br/>
Sen ne istediğini yazarsın; arama Haiku'ya, kod Sonnet'e, zor kararlar Opus'a gider.

[Ajanlar](#01--ajanlar) · [Skill'ler](#02--skilller) · [Mimari](#03--mimari) · [Ölçekleme](#04--ölçekleme) · [Kurulum](#05--kurulum) · [Prensipler](#06--prensipler) · [Diğer projeler](#07--diğer-projeler)

</div>

---

## `01` — Ajanlar

<img src="assets/yonlendirme.svg" width="100%" alt="Gelen istek, ağırlığına göre beş ajandan birine yönlendiriliyor: architect ve debugger Opus, implementer ve code-reviewer Sonnet, explorer Haiku kullanıyor."/>

| Ajan | Model | Ne zaman devreye girer |
|:--|:--|:--|
| [`architect`](agents/architect.md) | Opus | Mimari karar, çok dosyalı plan. Kod yazmaz. |
| [`debugger`](agents/debugger.md) | Opus | Nedeni belirsiz hata, kırılan test |
| [`implementer`](agents/implementer.md) | Sonnet | Planı belli kod, önce test |
| [`code-reviewer`](agents/code-reviewer.md) | Sonnet | Kod değişikliğinden sonra denetim |
| [`explorer`](agents/explorer.md) | Haiku | Dosya arama, özetleme |

---

## `02` — Skill'ler

Claude uygun olanı kendisi seçer. İstersen adıyla da çağırabilirsin: `/bug-fix sepet toplamı yanlış`

<table>
<tr>
<td width="50%" valign="top">

### Geliştirme

- [`feature-flow`](skills/feature-flow/SKILL.md): keşif, plan, kod ve denetimi sırayla yürütür
- [`tdd-workflow`](skills/tdd-workflow/SKILL.md): başarısız test görmeden kod yazdırmaz
- [`bug-fix`](skills/bug-fix/SKILL.md): kök nedeni bulur, testle kanıtlar, düzeltir

</td>
<td width="50%" valign="top">

### Kalite ve güvenlik

- [`security-audit`](skills/security-audit/SKILL.md): kod tabanını tarar, onayladığın açıkları kapatır
- [`perf-audit`](skills/perf-audit/SKILL.md): yavaşlığı ölçer, onayından sonra iyileştirir
- [`safe-refactor`](skills/safe-refactor/SKILL.md): davranışı testle sabitler, sonra sadeleştirir

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Bakım

- [`dependency-update`](skills/dependency-update/SKILL.md): paketleri risk sırasıyla günceller
- [`project-sync`](skills/project-sync/SKILL.md): `CLAUDE.md`'yi projeyle eşitler
- [`git-commit`](skills/git-commit/SKILL.md): Conventional Commits mesajı hazırlar

</td>
<td width="50%" valign="top">

### Ölçek

- [`scale-out`](skills/scale-out/SKILL.md): büyük işi parçalara böler, 100 ajana kadar dağıtır
- [`scale-out-run`](workflows/scale-out-run.js): kuyruğu ve denetimi yürüten workflow

</td>
</tr>
</table>

---

## `03` — Mimari

Yeni bir özellik istediğinde `feature-flow` şu yolu izler:

```mermaid
flowchart LR
    A["İsteğin"] --> B["explorer<br/>keşif"]
    B --> C["architect<br/>plan"]
    C --> D{"Onayın"}
    D -->|evet| E["implementer<br/>test ve kod"]
    D -->|değiştir| C
    E --> F["code-reviewer<br/>denetim"]
    F -->|bulgu var| E
    F -->|temiz| G["Rapor"]

    classDef user fill:#312e81,stroke:#818cf8,color:#ffffff
    classDef opus fill:#581c87,stroke:#c084fc,color:#ffffff
    classDef sonnet fill:#0e7490,stroke:#67e8f9,color:#ffffff
    classDef haiku fill:#14532d,stroke:#4ade80,color:#ffffff

    class A,D,G user
    class C opus
    class E,F sonnet
    class B haiku
```

---

## `04` — Ölçekleme

<img src="assets/olcekleme.svg" width="100%" alt="Yüz görev kuyrukta bekliyor ve onar onar tamamlanıyor."/>

| İş yükü | Ajan sayısı |
|:--|:--|
| Tek satırlık iş | Ajan açılmaz |
| 2-10 bağımsız parça | Parça başına bir ajan, aynı anda |
| 10'dan fazla parça | Kuyrukla, en çok 100 ajan |

- 20'den fazla ajan gerekiyorsa önce planı gösterir ve onayını ister.
- İki ajana aynı dosya yazdırılmaz; çakışma varsa iş hiç başlamaz.
- Aynı anda kaç ajanın çalışacağı Claude Code ayarına bağlıdır. Token tüketimi ajan sayısıyla birlikte artar.

---

## `05` — Kurulum

Projenin kök klasöründe çalıştır. `.claude/` altındaki aynı adlı dosyaların üzerine yazar.

**Windows PowerShell**

```powershell
git clone https://github.com/S1morgaq/Claude-Agent-Skills "$env:TEMP\claude-agent-skills"
New-Item -ItemType Directory -Force .claude | Out-Null
"agents", "skills", "workflows" | ForEach-Object { Copy-Item "$env:TEMP\claude-agent-skills\$_" .claude -Recurse -Force }
```

**Linux / macOS**

```bash
git clone https://github.com/S1morgaq/Claude-Agent-Skills /tmp/claude-agent-skills
mkdir -p .claude
cp -R /tmp/claude-agent-skills/{agents,skills,workflows} .claude/
```

---

## `06` — Prensipler

```text
01. Önce test, sonra kod.
02. Önce ölçüm, sonra iyileştirme.
03. Belirtiyi değil, kök nedeni düzelt.
04. Yeterli olan en az ajanla bitir.
05. Onay olmadan commit ve push yok.
06. Çalıştırılmayan test geçti sayılmaz.
```

---

## `07` — Diğer projeler

<table>
<tr>
<td width="50%" valign="top">

### [Nova Bot](https://github.com/S1morgaq/Nova-Public-Bot)

Tek projeden istediğin kadar botla çalışan Türkçe Discord altyapısı.

`TypeScript` `discord.js v14` `Express`

</td>
<td width="50%" valign="top">

### [ZentarNetwork Bot](https://github.com/S1morgaq/Minecraft-Discord-Bot)

Discord yönetimini Minecraft sunucusuyla imzalı bir köprü üzerinden birleştirir.

`Node.js` `MongoDB` `Java`

</td>
</tr>
<tr>
<td width="50%" valign="top">

### [Priv Bot](https://github.com/S1morgaq/ArdmetraDEV-v14-Discord-Priv-Bot)

Web panelli Discord koruma ve moderasyon sistemi.

`TypeScript` `MongoDB` `Express`

</td>
<td width="50%" valign="top">

### [Discord Müzik Botu](https://github.com/S1morgaq/Discord-Real-Music-Premium)

Kuyruk, ses filtreleri ve şarkı sözü destekli müzik botu.

`TypeScript` `Lavalink v4` `Redis`

</td>
</tr>
<tr>
<td width="50%" valign="top">

### [Park Ustası](https://github.com/S1morgaq/park-ustasi)

Kuş bakışı araba park etme oyunu, 20 bölüm. [Tarayıcıda oyna](https://s1morgaq.github.io/park-ustasi/)

`GDevelop 5` `JavaScript`

</td>
<td width="50%" valign="top">

### [Türkçe Kit](https://github.com/S1morgaq/Turkce-Kit)

Hatalı yazımları Türkçeye uygun hale getirir, Claude Code skill'i olarak da çalışır.

`Python` `Claude Code`

</td>
</tr>
</table>

<div align="center">

<br/>

<img src="assets/kapanis.svg" width="100%" alt="S1MORG: Build, Automate, Protect"/>

<sub>Designed with purpose. Developed with precision.</sub>

</div>
