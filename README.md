# Matthew Folawe Ogunnaike — Website + Article Dashboard

wLTaMTATVhTPSg8



This project has two parts:
1. **The website itself** — all your existing pages (Home, Story, Vision, etc.) untouched.
2. **A free article dashboard** — go to `/admin` on your live site, log in, and add new
   articles without touching any code.

Everything below is free. No credit card, no trial period, no hidden step where it starts
charging you later — this is the actual free tier of these tools, not a limited trial.

---

## One-time setup (about 15 minutes)

Netlify hosts your real site. A free service called **DecapBridge** powers the login
for `/admin` — Netlify's old built-in option for this (Identity + Git Gateway) was
deprecated, so DecapBridge is the current standard replacement, purpose-built for
exactly this.

### Step 1 — Put this project on GitHub
1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a new repository — or reuse the one you already have.
3. Upload this entire project folder to that repository, replacing what's there.

### Step 2 — Connect it to Netlify
1. Create a free account at [netlify.com](https://netlify.com) — sign up with GitHub.
2. Click **"Add new site" → "Import an existing project"**.
3. Choose your GitHub repository. Netlify auto-detects the build settings from
   `netlify.toml`. Click **Deploy**.
4. Your site goes live at an address like `https://your-site-name.netlify.app`.

### Step 3 — Create a free DecapBridge account
1. Go to [decapbridge.com](https://decapbridge.com) and sign up (free tier).
2. Click **"Create site"**, choose **"Classic"** (simple password login).
3. Link it to your GitHub repository.
4. You'll need a GitHub access token here — see Step 4 below, then come back and
   paste it in.
5. DecapBridge shows you three values: your repo name, a Site ID, and the gateway
   URL. You'll use these in Step 5.

### Step 4 — Create a GitHub access token
1. On GitHub: profile picture (top right) → **Settings** → scroll down to
   **Developer settings** → **Personal access tokens** → **Tokens (classic)**.
2. **Generate new token (classic)**. Name it "DecapBridge", set an expiration.
3. Check the **`repo`** permission box. Generate, then copy the token immediately
   (GitHub only shows it once).
4. Paste it into DecapBridge where it asks for your GitHub token.

### Step 5 — Update `public/admin/config.yml`
Open this file and replace the three placeholder lines at the top with the real
values from your DecapBridge dashboard:
```yaml
backend:
  name: git-gateway
  repo: your-username/your-repo-name
  branch: main
  identity_url: https://auth.decapbridge.com/sites/your-site-id
  gateway_url: https://gateway.decapbridge.com
```
Commit and push this change to GitHub. Netlify rebuilds your site automatically.

### Step 6 — Invite yourself and log in
1. In your DecapBridge dashboard, on your site's page, find **"Manage collaborators"**.
2. Invite your own email address.
3. Check your email, follow the link, set a password.
4. Go to `https://your-site-name.netlify.app/admin` and log in.

### Step 7 — Try it
Click **New Article**, fill in the fields, click **Publish**. Netlify rebuilds
automatically (about a minute), and your new article is live at
`/articles/your-article-title/`.

From here on: log into `/admin`, write, publish. No code, no developer needed.

---

## Running it on your own computer (optional, for developers)

```bash
npm install
npm run dev     # local preview at http://localhost:8080
npm run build   # builds the site into the _site folder
```

---

## How content is organized

- `src/*.html` — your existing hand-built pages. Edit these directly if you want to
  change anything about Home, Story, Vision, etc. They are not touched by the CMS.
- `src/articles/*.md` — every article, as a simple text file. The CMS writes these
  automatically when you publish through `/admin`. You can also add one manually by
  copying an existing file's format.
- `src/_includes/base.njk` — the shared header/footer/styling wrapper for article pages.
- `src/_includes/article.njk` — the layout for a single article page.
- `src/articles.njk` — the "All Articles" list page at `/articles/`.
- `public/admin/config.yml` — controls what fields show up in the dashboard form. Add a
  new category, and it'll show up as an option next time you write an article.

## If you ever want to add more CMS-managed content types

The same pattern (Teachings, Resources, etc.) can be added later by duplicating the
`articles` collection block in `public/admin/config.yml` and creating a matching
Eleventy template — ask your developer (or Claude) to wire up a new one when you're ready.