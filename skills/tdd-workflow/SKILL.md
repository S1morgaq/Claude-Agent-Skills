---
name: tdd-workflow
description: Kod yazmadan önce plan ve başarısız test zorunluluğu getiren TDD akışı. Yeni özellik, hata düzeltmesi veya davranış değiştiren her kod işinde, ilk satır üretim kodundan ÖNCE kullan. Yalnızca belge veya ayar değişikliğinde kullanma.
model: sonnet
allowed-tools: Read, Grep, Glob
---

# TDD Akışı

**Kural: Başarısız bir test görmeden üretim kodu yazma.**

## 1. Plan
- Beklenen davranışı 1-3 maddeyle yaz.
- Dokunulacak dosyaları ve kenar durumları listele.
- Test aracı yoksa dur, hangisinin kurulacağını sor.

## 2. Kırmızı
- Tek bir davranış için test yaz ve çalıştır.
- Doğru nedenle başarısız olduğunu gör (yazım veya import hatası sayılmaz).

## 3. Yeşil
- Testi geçiren en az kodu yaz.
- İlgili testlerin tümünü çalıştır.

## 4. Sadeleştir
- Testler yeşilken tekrarları temizle, sonra yeniden çalıştır.
- Sıradaki davranış için 2. adıma dön.

## Yasaklar
- Testi geçirmek için testi zayıflatma, atlama veya silme.
- Hata düzeltmesini, hatayı yakalayan test olmadan bitirme.
- Çalıştırılmamış testi geçti diye raporlama.
