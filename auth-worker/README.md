# Autentificare admin (Sveltia CMS)

Worker Cloudflare care face logarea cu GitHub pentru `/admin`.
Cod preluat din [sveltia/sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) (licență MIT, vezi LICENSE.txt).

Variabile setate în Cloudflare (Settings → Variables and Secrets):
- `GITHUB_CLIENT_ID` – din aplicația OAuth GitHub
- `GITHUB_CLIENT_SECRET` – secret, din aplicația OAuth GitHub
- `ALLOWED_DOMAINS` – în wrangler.toml
