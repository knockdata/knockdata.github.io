# knockdata.com

The site of Knock Data AB: a static Next.js site (plain JavaScript), exported to `out/` and served by GitHub Pages.

- `npm install`, then `npm run dev` to work on it at http://localhost:3000
- `npm run build` writes the static site to `out/`
- A push to `master` builds and deploys it (`.github/workflows/pages.yml`)

Articles are markdown files in `posts/` (title, date, summary, image, old_paths in the front matter). `old_paths` lists the addresses the post had on the earlier sites; each gets a page that sends the reader on to `/blog/<name>/`.
