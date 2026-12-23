---
name: safe-refactor
description: Davranışı değiştirmeden kodu sadeleştirir, böler veya taşır; önce mevcut davranışı testle sabitler. Kullanıcı "refactor et", "temizle", "bu dosyayı böl", "tekrarları kaldır" dediğinde kullan. Davranış değişecekse kullanma.
model: sonnet
argument-hint: "[dosya veya modül]"
allowed-tools: Read, Grep, Glob, Agent
---

# Güvenli Refactor

**Kural: Dışarıdan görülen davranış aynı kalır.**

## 1. Sabitle
- Hedefi çağıran tüm yerleri bul (`explorer`).
- Mevcut testleri çalıştır; kırmızıysa dur ve bildir.
- Testsiz davranış için bugünkü çıktıyı sabitleyen test yaz; hatalı görünen davranışı da olduğu gibi sabitle.

## 2. Planla
- Somut sorunu yaz: tekrar, uzun fonksiyon, karışık sorumluluk, ölü kod.
- Adımları tek başına geri alınabilir parçalara böl.
- Dışa açık isim veya imza değişecekse önce onay al.

## 3. Uygula
- Testleri ve değişikliği `implementer` yapsın, sonucu `code-reviewer` denetlesin.
- Her adımda tek tür değişiklik yap: taşı, yeniden adlandır, ayır veya sil.
- Her adımdan sonra testleri çalıştır; kırılırsa testi değil adımı geri al.
- Kodla çelişen yorumu koru ve çelişkiyi bildir.
- Silmeden önce dinamik kullanımı da ara (string ile çağrı, config, export).

## 4. Bitir
- Sabitleyen testler değişmeden geçmeli.
- Raporla: ne sadeleşti, satır farkı, bulunan ama düzeltilmeyen hatalar

## Yasaklar
- Refactor ile hata düzeltmeyi veya özellik eklemeyi karıştırma.
- Tek kullanımlık soyutlama ekleme.
- Kod daha basit olmuyorsa değiştirme, bunu söyle.
