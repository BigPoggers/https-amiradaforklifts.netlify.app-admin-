# A Miranda Forklifts — Netlify CMS-ready site

Steps to deploy:
1. Create a GitHub repository and push the contents of this folder.
2. In Netlify, create a new site and connect the GitHub repo.
3. In Netlify dashboard, enable **Identity** (Settings > Identity > Enable) and then under **Identity** enable **Git Gateway**.
4. Invite yourself in Identity or enable registration. Use the invite link or register, then go to `https://<your-site>.netlify.app/admin/` and log in.
5. From the CMS, create new Forklift entries (they will be saved under `data/forklifts/` as individual JSON files). Upload images via the media widget and they will be stored under `/uploads`.

Notes:
- The site frontend loads listings from `/data/index.json` if present; otherwise it will show any example JSON in `/data`.
- If you want an aggregated `data/index.json` listing, you can create it manually or use a small script to generate it from `data/forklifts/*.json`. The CMS will create individual files per listing which Netlify will serve as static JSON.
