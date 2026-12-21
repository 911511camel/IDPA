# IPDA Philippines — Website

Static single-page site for the **International Partnership and Development Association of the Philippines, Inc. (IPDA Philippines)**.

**Live:** <https://ipda.world>

- `index.html` — homepage (styles, scripts, and core photographs embedded, with seasonal theme in `ipda-holiday.css`, `ipda-holiday.js`, and `ipda-jingle-bells.wav`)
- `investments/index.html` — Investment Opportunities & Industrial Equipment Leasing Program page
- `investments/IPDA_Official_Proposal_Submission_Draft.docx` — downloadable editable official proposal submission template (Microsoft Word `.docx`)
- `asean-2026/`, `sino-phil-2026/` — event photography and videos
- `ipda-holiday.css`, `ipda-holiday.js`, `ipda-jingle-bells.wav`, `holiday-bg/` — seasonal holiday styling, rotating 5-photo background, and music toggle
- `robots.txt` — crawler rules
- `logo-mark.png` — emblem only, transparent background
- `logo-full.png` — full lockup, transparent background
- `_headers` — security and caching headers
- `wrangler.jsonc` — Cloudflare Worker config (assets + custom domains)
- `DEPLOY.md` — deployment runbook

## Local preview

```bash
python3 -m http.server 5500
# http://127.0.0.1:5500/
# http://127.0.0.1:5500/investments/
```

## Deploy

```bash
rm -rf dist && mkdir -p dist
cp -r index.html investments holiday-bg ipda-holiday.css ipda-holiday.js ipda-jingle-bells.wav asean-2026 sino-phil-2026 _headers robots.txt logo-mark.png logo-full.png dist/
CLOUDFLARE_API_TOKEN=$(cat ~/.config/ipda/cloudflare-911511) \
CLOUDFLARE_ACCOUNT_ID=2520726af8a73ddd60097700ebec6562 \
npx wrangler deploy
```

See `DEPLOY.md` for details, DNS and certificate notes.
