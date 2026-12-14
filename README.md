# Jahidul Islam, Data Analyst portfolio

Next.js (App Router) + TypeScript + Tailwind. Static export, deployed free on GitHub Pages.

## Edit your content (no code needed)
- `content/site.json`: name, bio, links, skills, reviews, experience, education, learning roadmap, stats.
  - Skill level bar: add `"level": 70` to a skill. No level means no bar.
  - Reviews: add `{ "name": "", "role": "", "quote": "", "project": "", "rating": 5 }`. The section appears only when you have at least one real review.
  - Stats: `"stats": [["5","projects"],["3","clients"]]`. Empty means hidden.
  - Photo and CV: put files in `public/` (for example `public/me.jpg`, `public/cv.pdf`), then set `"photo": "me.jpg"` and `"cv": "cv.pdf"`.
- `content/projects.json`: one object per project:
```json
{ "slug": "sales-dashboard", "title": "Shop sales dashboard", "category": "Dashboards",
  "summary": "One sentence.", "problem": "...", "data": "...", "method": "...",
  "tools": ["Power BI", "SQL"], "insights": ["..."], "recommendations": ["..."],
  "links": [{ "label": "GitHub", "url": "https://..." }],
  "images": ["projects/sales-1.png"],
  "chart": { "title": "Sales by weekday", "data": [{ "label": "Sat", "value": 40 }] } }
```
Categories: Dashboards, SQL, Python, Machine Learning. Screenshots go in `public/projects/`.

## Run locally
`npm install` then `npm run dev` (open http://localhost:3000).

## Deploy on GitHub Pages (no domain needed)
1. Create a GitHub repo (name it `itsjahidul-islam.github.io` for the address `https://itsjahidul-islam.github.io`, or any name like `portfolio` for `https://itsjahidul-islam.github.io/portfolio`).
2. Push this folder to the `main` branch.
3. In the repo: Settings, Pages, Source = GitHub Actions.
4. Every push to `main` rebuilds and publishes automatically.

The contact form opens the visitor's email app with the message filled in, because GitHub Pages has no server.
