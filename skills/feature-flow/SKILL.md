---
name: feature-flow
description: Yeni özelliği baştan sona yürütür - keşif, plan, onay, TDD ile kod, denetim. Kullanıcı "şu özelliği ekle", "şunu geliştir", "sıfırdan yap" dediğinde ve iş birden fazla dosyayı etkiliyorsa kullan. Tek dosyalık küçük değişiklikte veya hata düzeltmede kullanma.
model: sonnet
argument-hint: "[özellik açıklaması]"
allowed-tools: Read, Grep, Glob, Agent
---

# Özellik Akışı

## 1. Netleştir
- İstenen davranışı ve bitti ölçütünü 3-5 maddeyle yaz.
- Yalnızca sonucu değiştiren belirsizlikleri, tek seferde sor.

## 2. Keşfet
- `explorer` ile ilgili dosyaları, benzer kodu ve test düzenini bul.
- Boş projede bu adımı atla.

## 3. Planla
- Birden çok makul çözüm varsa veya 3'ten fazla dosya değişecekse `architect` çağır; değilse planı kendin yaz.
- Plan: adımlar, dosyalar, önce yazılacak testler, paralel yapılabilecek parçalar.
- Planı göster, onay al ve **dur**.

## 4. Uygula
- Her bağımsız parçaya bir `implementer` ver; görev metni tek başına anlaşılır olsun.
- Aynı dosyaya dokunan parçaları sırayla yap.
- 10'dan fazla parça varsa `scale-out` kullan.

## 5. Denetle
- `code-reviewer` çağır; kritik ve önemli bulguları `implementer` ile düzelt.
- En fazla 2 düzeltme turu yap, kalan sorunları kullanıcıya bildir.
- Tüm testleri bir kez birlikte çalıştır.

## 6. Bitir
- Bitti ölçütlerini tek tek karşılaştır.
- Raporla: ne değişti, test sonucu, ne kaldı.
