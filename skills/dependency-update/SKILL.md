---
name: dependency-update
description: Paketleri risk sırasına göre, her adımda test ederek günceller. Kullanıcı "paketleri güncelle", "bağımlılıkları yükselt", "şu kütüphaneyi son sürüme çıkar" dediğinde kullan. Yeni paket eklemede kullanma.
model: sonnet
argument-hint: "[paket adı veya boş]"
allowed-tools: Read, Grep, Glob, Bash(npm outdated), PowerShell(npm outdated)
---

# Bağımlılık Güncelleme

## 1. Hazırla
- Paket yöneticisini lock dosyasından belirle; başkasını kullanma.
- Testleri çalıştır; kırmızıysa dur, mevcut durumu bildir.
- Geri dönüş noktası olsun: git'te temiz çalışma alanı veya paket ve lock dosyasının yedeği.

## 2. Listele
- Eski paketleri çıkar (`npm outdated`, `pip list --outdated` vb.).
- **Grup 1:** güvenlik düzeltmeleri
- **Grup 2:** yama ve küçük sürümler
- **Grup 3:** büyük sürümler
- Tabloyu göster, onay al ve **dur**.

## 3. Güncelle
- Grup 1 ve 2: birlikte güncelle, test et; kırılırsa ikiye bölerek sorumlu paketi bul.
- Grup 3: tek tek. Önce resmi geçiş notunu oku, kırıcı değişiklikleri kodda ara.
- Her adımda kurulum, derleme ve testleri çalıştır.
- Sorunlu paketi eski sürümünde bırak ve nedenini yaz.

## 4. Bitir
- Tablo: paket, eski sürüm, yeni sürüm, sonuç
- Ertelenenler ve gereken kod değişiklikleri

## Yasaklar
- `--force`, `--legacy-peer-deps` veya testi atlama ile sorunu geçiştirme.
- Lock dosyasını silip baştan oluşturma.
- Geçiş notunu okumadan sürüm davranışı hakkında tahmin yürütme.
