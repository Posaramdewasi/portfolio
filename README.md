Advanced Cyber Portfolio

- Open `index.html` in a browser to view the site locally.
- Files modified/added:
  - `index.html` — new responsive layout, hero, gallery, contact.
  - `style.css` — updated styles including glassmorphism, grid, and responsive nav.
  - `script.js` — interactivity: menu, theme, lightbox, form simulation.
  - `assets/hero.svg`, `assets/sample1.svg`, `assets/sample2.svg` — SVG placeholders and illustration.
    - `assets/photo.png` — profile photo used in hero.
    - `assets/network.svg` — network/threat map visual.

Notes
- This is a static site; contact form simulates sending locally. Replace with backend endpoint to actually send messages.
- Theme toggle uses `localStorage` to persist preference.

Recent visual updates:
- Circular profile photo with hover ring and parallax motion.
- Subtle particle background (`#particles`) for depth.
- Matrix overlay and a Live Lab terminal for demo output.
 - Optimizations: reduced CPU usage for canvases, requestAnimationFrame loops,
   and support for `prefers-reduced-motion` (animations are disabled for users who prefer less motion).
 - Profile photo uses `loading="lazy"`, `decoding="async"`, `width/height` and responsive `srcset` for better layout stability.

Changes in this update:
- The `gallery` and `lightbox` were removed to simplify UX and replaced by animated project previews and hero interactivity.
- Added advanced animations: hero parallax/float, card tilt, reveal-on-scroll.

Try it
- On Windows (cmd.exe):

```bat
start index.html
```

Publishing instructions (register domain & deploy)
-----------------------------------------------

IMPORTANT: I cannot buy a domain or change DNS for you. Below are clear steps so you can register `posuportfoliyo.com` and point it at the hosted site. After following these steps the website will be reachable at `https://posuportfoliyo.com`.

1) Buy the domain
  - Register `posuportfoliyo.com` at a registrar (Namecheap, Google Domains, GoDaddy, etc.). Keep the account credentials handy.

2) Choose a host — quick options
  - GitHub Pages (free, simple): good for static sites. We'll use a repository named e.g. `posuportfoliyo` and enable Pages from `main` branch.
  - Netlify (free tier): drag-and-drop or connect GitHub for continuous deploys. Provides automated HTTPS and easier custom-domain setup.
  - Vercel (free tier): similar to Netlify, great for static + serverless functions.

3) Quick GitHub Pages workflow (recommended if you use GitHub):
  - Create a GitHub repo and push this project (commands below).
  - Add the `CNAME` file (already present in this project) containing `posuportfoliyo.com` to the repository root.
  - On GitHub: Settings → Pages → Source: `main` branch (or `gh-pages`), save.
  - On your domain registrar: set A records for the apex domain to these GitHub Pages IP addresses:
      185.199.108.153
      185.199.109.153
      185.199.110.153
      185.199.111.153
    and add a CNAME for `www` pointing to `<your-github-username>.github.io` (or the repository URL) — or point `www` to the same as the Pages site.
  - Back in GitHub Pages settings, enforce HTTPS when the certificate becomes available.

  Commands to create repo and push from this folder (Windows cmd):
  ```bat
  cd "%USERPROFILE%\Downloads\Advanced_Cyber_Portfolio"
  git init
  git add .
  git commit -m "chore: initial site for posuportfoliyo.com"
  :: create repo on GitHub via web or use `gh` CLI: gh repo create posuportfoliyo --public --source=. --push
  :: or add remote and push:
  git remote add origin https://github.com/<your-username>/posuportfoliyo.git
  git branch -M main
  git push -u origin main
  ```

4) Netlify (drag & drop):
  - Go to https://app.netlify.com/drop and drop the project folder (or connect to GitHub for automated deploys).
  - In Netlify site settings → Domain management, add custom domain `posuportfoliyo.com`.
  - Netlify will show DNS instructions (recommended: add CNAME for `www` and use Netlify DNS or an ALIAS/ANAME for root). Follow Netlify's guidance and enable HTTPS.

5) Vercel:
  - Sign in at https://vercel.com, import the GitHub repo and deploy.
  - Add custom domain `posuportfoliyo.com` in Vercel project settings and follow the DNS instructions; enable HTTPS.

Notes on DNS & SSL:
  - After pointing DNS it can take from a few minutes to 24–48 hours to propagate.
  - Most providers will issue a TLS certificate automatically (GitHub Pages, Netlify, Vercel) once DNS is correct.

If you want, I can:
  - Create the GitHub `origin` remote and push for you if you provide a GitHub repo URL or give me a `gh` token (not recommended here). Alternatively I can generate the exact commands and you can paste them in your terminal.
  - Create a zip of the site for manual upload to Netlify.

Tell me which hosting provider you prefer (GitHub Pages, Netlify, Vercel) and whether you want me to create a `zip` of the site or prepare the GitHub push commands with your GitHub username. I can't register the domain or change its DNS for you, but I will guide every step so your site goes live at `posuportfoliyo.com`.
