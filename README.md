# moataz-portfolio-v3

Arabic (RTL) portfolio site, version 3. A single page that lists 51 projects with live links, plus a short project-request form.

**Live:** https://moataz-mohamed.vercel.app

![Desktop preview](preview-desktop.jpg)

## What is in it

- One-page layout with a reel-style animated background.
- A project list (51 entries) with short descriptions taken from each project's own README. Entries with no public link are marked as such.
- A project-request form with a basic spam trap.
- Open Graph and Twitter metadata, and a site icon.

## Tech

Plain HTML, CSS and JavaScript. No build step and no dependencies. Deployed on Vercel (`vercel.json` sets the security headers).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and metadata |
| `style.css` | Styles |
| `app.js` | Animation, filters and the request form |
| `projects.js` | The project list, one place for all entries |
| `assets/`, `*.jpg`, `*.svg` | Images and icons |

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Status

This version is kept for reference. The current portfolio is at https://portfolio-moataz.vercel.app and the full-stack version is [moataz-portfolio-v4](https://github.com/moatazsmohamed/moataz-portfolio-v4).

## License

Copyright (c) 2026 Moataz Mohamed. All rights reserved. See [NOTICE](NOTICE).
