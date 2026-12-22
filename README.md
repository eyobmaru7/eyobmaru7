# Eyob Maru — Data Analytics Portfolio

A lightweight, responsive static portfolio built with HTML, CSS and vanilla JavaScript. There is no build step, framework, external dependency or backend.

## Run locally

Open `index.html` in a browser, or start a simple local server inside this folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customize before publishing

1. Open `config.js` and fill in the real URLs for your GitHub profile, LinkedIn, Google Docs résumé and three project repositories. The optional email field accepts a `mailto:` link. Empty links are intentionally inactive.
2. In Google Docs, make a separate public-facing résumé copy. Set general access to **Anyone with the link → Viewer** if you want recruiters to open it without requesting access. Remove personal information you don't want to share publicly.
3. Edit project descriptions, technologies, skills and experience in `index.html`. The starting content reflects known prior work and learning projects; verify dates, wording and project status. Replace the illustrative project visuals with your actual dashboard/project screenshots if desired. Do not present illustrative bars as real project findings.
4. In `styles.css`, change the custom properties at the top to customize the palette. The existing layout is optimized for desktop and mobile.
5. To add a project, duplicate a project article inside the project grid, replace its description, and add a uniquely named entry to `config.js` matching the new link's `data-link` attribute. The URL must be HTTPS.

## Deploy on GitHub Pages

### With the GitHub website

1. Create a public repository named `YOUR-USERNAME.github.io` (replace YOUR-USERNAME with your actual GitHub username).
2. Extract this ZIP. Upload the **contents** of the extracted portfolio folder directly to your repository's root. Make sure `index.html` is at the root, not inside another folder.
3. Commit the files to `main`.
4. Go to **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Once published, visit `https://YOUR-USERNAME.github.io/`.

### With Git

After creating an empty repository on GitHub, run these commands from the extracted portfolio directory:

```bash
git init
git add .
git commit -m "Create data analytics portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

Then enable GitHub Pages as described above. For future changes, edit the files, then run:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Official GitHub guide: https://docs.github.com/en/pages/quickstart

## Files

- `index.html` — Sections, personal information, project cards, experience and links
- `styles.css` — Design, responsive layout and accessibility styles
- `config.js` — All external link destinations in one place
- `script.js` — Link validation, mobile navigation and dynamic copyright year
- `favicon.svg` — Browser tab icon
- `.nojekyll` — Optional marker to serve this static site without Jekyll
- `README.md` — Setup, customization and deployment instructions

## Privacy

A GitHub Pages website is public. Do not commit passwords, API keys, employer-owned scripts, confidential screenshots, internal hostnames, customer information or other sensitive data. Review and sanitize any linked project repos, especially prior employer-related SQL scripts.
