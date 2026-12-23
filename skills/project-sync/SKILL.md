---
name: project-sync
description: CLAUDE.md içindeki teknoloji yığını ve komutları projenin gerçek durumuyla eşitler. Projeye ilk kod veya paket dosyası eklendiğinde, komutlar değiştiğinde ya da kullanıcı "CLAUDE.md'yi güncelle" dediğinde kullan.
model: haiku
allowed-tools: Read, Grep, Glob
---

# CLAUDE.md Eşitleme

## 1. Kanıt topla
- **Yığın:** paket ve ayar dosyaları (`package.json`, `pyproject.toml`, `go.mod`, `tsconfig.json` vb.)
- **Komutlar:** paket dosyasındaki script'ler, `Makefile`, CI dosyaları
- **Paket yöneticisi:** lock dosyası
- Yalnızca dosyada gördüğünü yaz; bulamadığına "belirlenmedi" yaz.

## 2. Karşılaştır
- `CLAUDE.md` içindeki her satırı kanıtla karşılaştır.
- Yanlış, eksik ve artık geçersiz olanları listele.

## 3. Güncelle
- Yalnızca "Teknoloji yığını" ve "Komutlar" bölümlerini değiştir.
- Yasaklar, yönlendirme ve ölçekleme bölümlerine dokunma; öneri varsa söyle.
- Dosyayı 60 satırın altında tut; koddan okunabilen ayrıntıyı ekleme.
- Test aracı destekliyorsa tek test dosyası çalıştırma komutunu da yaz.

## 4. Raporla
- Değişen satırlar ve her birinin kaynağı olan dosya
- Çalıştırılıp denenmemiş komutları "denenmedi" diye belirt.
