---
name: scale-out
description: Büyük işi bağımsız parçalara bölüp iş yüküne göre 2-100 alt ajana dağıtır. Çok sayıda dosya, modül veya kayıt üzerinde aynı tür iş (taşıma, tarama, toplu düzenleme, denetim) gerektiğinde ya da kullanıcı "ajanlara böl", "paralel yap", "toplu işle" dediğinde kullan. Tek parçalık veya sıralı işlerde kullanma.
model: opus
allowed-tools: Read, Grep, Glob, Agent
---

# Ölçekli Dağıtım

## 1. Parçala
- Önce iş listesini çıkar (dosya, modül, kayıt).
- Küçük parçaları grupla; bir ajana anlamlı büyüklükte iş ver.
- Birbirinin sonucunu bekleyen işleri aynı tura koyma.
- Yazan iki parça aynı dosyayı içermesin.

## 2. Sayıyı seç
- **1 parça:** tek ajan, bu skill gerekmez.
- **2-10 parça:** `Agent` aracını tek mesajda parça sayısı kadar çağır.
- **10'dan fazla parça:** `scale-out-run` workflow'unu çalıştır.
- Sayıyı doldurmak için ajan açma; en az ajanla bitir.

## 3. Onay al
- Denetçiler dahil 20'den fazla ajan gerekiyorsa sayı, ajan türü ve planı göster.
- Açık onay gelmeden `approved: true` gönderme.

## 4. Çalıştır
`Workflow` aracı, `name: "scale-out-run"`, `args`:
```json
{
  "tasks": [
    { "id": "auth", "agent": "implementer", "prompt": "Tam ve tek başına anlaşılır görev", "files": ["src/auth.ts", "src/auth.test.ts"] }
  ],
  "review": true,
  "isolate": false,
  "approved": false
}
```
- **agent:** `explorer`, `implementer`, `debugger`, `architect`, `code-reviewer`
- **files:** yazan ajanlarda zorunlu; dokunulacak tüm dosyalar
- **review:** yazan ajan varsa varsayılan açık; 10 parçaya 1 denetçi
- **isolate:** yazan her ajana ayrı worktree; git deposu ister, sonuçları sen birleştirirsin

## 5. Bitir
- `failed` ve `unreviewed` listelerini kontrol et; başarısızları bir kez yeniden dene.
- Tüm testleri bir kez birlikte çalıştır.
- Kaç ajan çalıştığını, neyin bittiğini ve neyin kaldığını raporla.
