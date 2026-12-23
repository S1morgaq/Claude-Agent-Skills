---
name: git-commit
description: Değişiklikleri okuyup Conventional Commits biçiminde commit mesajı üretir. Kullanıcı "commit at", "commit mesajı yaz" veya "değişiklikleri kaydet" dediğinde kullan. Onay almadan commit atmaz.
model: haiku
allowed-tools: Bash(git status *), Bash(git diff *), Bash(git log *), PowerShell(git status *), PowerShell(git diff *), PowerShell(git log *)
---

# Commit Mesajı

## Adımlar
- `git status` ve `git diff --staged` çalıştır; stage boşsa `git diff` oku.
- Dil ve kapsam adları için `git log --oneline -10` çıktısına uy.
- İlgisiz değişiklikler varsa ayrı commit'ler öner.
- Mesajı ve dosya listesini göster, onay alınca commit at.

## Biçim
```
type(scope): özet

Neden yapıldığı (gerekiyorsa)

BREAKING CHANGE: açıklama (varsa)
```

- **type:** `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`
- **scope:** isteğe bağlı, etkilenen modül
- **özet:** en fazla 72 karakter, küçük harfle başlar, sonunda nokta yok
- Kırıcı değişiklikte type'tan sonra `!` koy: `feat(api)!: ...`

## Yasaklar
- `.env`, anahtar veya parola içeren dosyayı ekleme; görürsen uyar.
- `git add -A`, `--no-verify`, `--amend` veya push'u istenmeden kullanma.
- Git deposu yoksa `git init` çalıştırma, kullanıcıya sor.
