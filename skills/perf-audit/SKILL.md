---
name: perf-audit
description: Yavaşlığın nedenini ölçerek bulur, etkisine göre sıralar ve onay sonrası ölçümle kanıtlanan iyileştirme yapar. Kullanıcı "yavaş", "hızlandır", "performans", "çok bellek kullanıyor" dediğinde kullan. Ölçülebilir bir sorun yokken kullanma.
model: opus
argument-hint: "[yavaş olan işlem]"
allowed-tools: Read, Grep, Glob
---

# Performans Denetimi

**Kural: Önce ölç. Ölçülmemiş iyileştirme yapma.**

## 1. Ölç
- Yavaş senaryoyu ve hedefi belirle (ör. 2 sn → 300 ms); hedef yoksa sor.
- Gerçekçi veri boyutuyla tekrar edilebilir bir ölçüm betiği yaz; onaydan önce proje dışında, geçici klasörde tut.
- En az 5 kez çalıştır; ortanca değeri ve ortamı kaydet.

## 2. Darboğazı bul
- Yığının kendi profil aracını kullan; süreyi en çok harcayan yeri bul.
- **Veritabanı:** N+1 sorgu, eksik index, gereksiz sütun, sayfalama yok
- **Kod:** iç içe döngü, tekrarlanan hesap, sıralı bekleyen bağımsız istekler
- **Arayüz:** gereksiz yeniden çizim, büyük paket, optimize edilmemiş görsel
- **Bellek:** temizlenmeyen dinleyici, sınırsız önbellek, tüm dosyayı belleğe alma

## 3. Raporla
- Her bulgu: `yol:satır`, ölçülen pay, çözüm, beklenen kazanç, risk
- Çözümü proje koduna dokunmadan geçici bir kopyada ölçebilirsin.
- Kazanç/risk oranına göre sırala; ölçmediğini "tahmin" diye işaretle.
- Hangilerinin yapılacağını sor ve **dur**.

## 4. İyileştir (yalnızca onaylananlar)
- Davranışı koruyan test yoksa önce yaz.
- Tek seferde bir değişiklik yap (`implementer`), aynı komutla yeniden ölç.
- Fark ölçüm oynaklığından küçükse değişikliği geri al.

## 5. Bitir
- Önce/sonra tablosu, hedefe ulaşıldı mı, kalan darboğaz
- Önbellek eklendiyse ne zaman geçersiz olduğunu yaz.
