---
name: bug-fix
description: Hatayı yeniden üretip kök nedenini bulur, testle kanıtlar ve en küçük değişiklikle düzeltir. Kullanıcı "çalışmıyor", "hata veriyor", "bozuldu", "şunu düzelt" dediğinde veya bir hata çıktısı yapıştırdığında kullan. Yeni özellik eklemede kullanma.
model: sonnet
argument-hint: "[hata mesajı veya belirti]"
allowed-tools: Read, Grep, Glob, Agent
---

# Hata Düzeltme

**Kural: Hatayı gösteren başarısız test olmadan düzeltme yapma.**

## 1. Yeniden üret
- Beklenen ve gerçekleşen davranışı birer cümleyle yaz.
- Hatayı üreten en kısa komutu veya girdiyi bul.
- Üretemiyorsan dur; eksik bilgiyi (sürüm, girdi, log) iste.

## 2. Kök nedeni bul
- Neden kodda açıkça görülüyorsa 3. adıma geç; `implementer` önce başarısız testi yazsın.
- Görülmüyorsa `debugger` çağır; belirtiyi, komutu ve tam çıktıyı ver.
- "Neden" sorusunu belirtinin değil, hatalı verinin oluştuğu yere kadar sür.

## 3. Düzelt
- Kök nedeni gideren en küçük değişikliği `implementer` ile yap.
- Hatayı gizleyen `try/catch`, varsayılan değer veya özel durum ekleme.
- Aynı hatalı kalıbı kodun geri kalanında ara; bulduklarını bildir, izinsiz değiştirme.

## 4. Doğrula
- Ajan raporuna güvenme; yeni testi, sonra tüm testleri kendin çalıştır.
- 1. adımdaki komutu yeniden çalıştır.
- 2 deneme sonuçsuz kaldıysa düzeltmeleri üst üste yığma; geri al ve 2. adıma dön.

## 5. Raporla
- Kök neden (`yol:satır`), düzeltme, eklenen test, benzer riskli yerler
