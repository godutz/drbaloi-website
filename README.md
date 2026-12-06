# doctorbaloi.ro – website nou

Site static construit cu **Astro 7**, administrat din **Sveltia CMS** (`/admin`). Fără bază de date și fără server de aplicație: tot conținutul stă în fișiere din `src/content` și `src/data`, iar adminul salvează modificările direct în repo-ul GitHub, după care hostingul republică automat site-ul (~1 minut).

## Pornire locală
```bash
npm install
npm run placeholders   # creează imagini temporare doar pentru fișierele care lipsesc
npm run dev            # http://localhost:4321
npm run build          # generează site-ul în dist/
```

## Structura conținutului
| Ce | Unde | Editabil în admin |
|---|---|---|
| Date clinică, telefon, program, social | `src/data/settings.json` | Setări site |
| Pagina principală | `src/data/home.json` | Pagini → Pagina principală |
| Despre noi | `src/data/despre.json` | Pagini → Despre noi |
| Tarife | `src/data/tarife.json` | Pagini → Tarife |
| Tratamente (8) | `src/content/tratamente/*.md` | Tratamente |
| Tehnologii (7) | `src/content/tehnologii/*.md` | Tehnologii |
| Echipa | `src/content/echipa/*.md` | Echipa |
| Cazuri înainte/după | `src/content/cazuri/*.md` | Cazuri |
| Articole | `src/content/articole/<categorie>/*.md` | Articole |
| Pagini legale | `src/content/pagini/*.md` | Pagini legale |
| Imagini | `public/images/uploads/` | Biblioteca media |

URL-urile sunt identice cu cele ale site-ului vechi (fără redirecturi necesare).

## Imagini
Imaginile originale păstrează numele de pe site-ul vechi. Copiază-le în `public/images/uploads/` (suprascriu placeholder-ele).

## Publicare (Cloudflare Pages – recomandat, gratuit)
1. Urcă proiectul într-un repo GitHub privat (ex. `drbaloi-website`).
2. Cloudflare → Workers & Pages → Create → Pages → conectează repo-ul. Build command `npm run build`, output `dist`.
3. Adaugă domeniul `doctorbaloi.ro` (+ `www`) la proiect.

## Admin (Sveltia CMS)
1. Deploy worker-ul de autentificare: https://github.com/sveltia/sveltia-cms-auth (buton „Deploy to Cloudflare").
2. Creează un GitHub OAuth App (Settings → Developer settings → OAuth Apps), callback: `https://<worker>.workers.dev/callback`. Pune Client ID/Secret în variabilele worker-ului (`GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `ALLOWED_DOMAINS=doctorbaloi.ro`).
3. În `public/admin/config.yml` completează `repo:` și `base_url:`.
4. Clientul primește un cont GitHub (gratuit) cu acces de colaborator la repo și intră pe `https://www.doctorbaloi.ro/admin`.

## Formular de programare
Fără configurare, formularul deschide e-mailul vizitatorului cu mesajul precompletat. Pentru trimitere directă, creează un formular gratuit pe Formspree sau Web3Forms și pune URL-ul în Setări site → „Endpoint formular".
