# Matthew Folawe Ogunnaike — Website + Article Dashboard

This project has two parts:
1. **The website itself** — all your existing pages (Home, Story, Vision, etc.) untouched.
2. **A free article dashboard** — go to `/admin` on your live site, log in, and add new
   articles without touching any code.

Everything below is free. No credit card, no trial period, no hidden step where it starts
charging you later — this is the actual free tier of these tools, not a limited trial.

---

## One-time setup (about 15 minutes)

Everything lives on one platform: **Netlify** hosts your real site *and* powers the
`/admin` dashboard. No second platform, nothing to keep in sync.

### Step 1 — Put this project on GitHub
1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a new repository (e.g. `matthew-folawe-website`) — or reuse the one you
   already have.
3. Upload this entire project folder to that repository, replacing what's there.
   (Easiest way if you're not familiar with git: on your repository page, click
   **"Add file" → "Upload files"** and drag this whole folder in.)

### Step 2 — Connect it to Netlify
1. Create a free account at [netlify.com](https://netlify.com) — sign up with your GitHub
   account, it's faster.
2. Click **"Add new site" → "Import an existing project"**.
3. Choose your GitHub repository.
4. Netlify auto-detects the build settings from `netlify.toml` (already included:
   build command `npm run build`, publish folder `_site`). Click **Deploy**.
5. Your site goes live at an address like `https://your-site-name.netlify.app`. Connect
   your real domain any time under **Site configuration → Domain management** — free to
   do, and once connected, `/admin` lives at `yourdomain.com/admin` too.

### Step 3 — Turn on the dashboard (Identity + Git Gateway)
This is what makes `/admin` work — it's what lets you log in and write articles.
1. In your Netlify site dashboard, go to **Site configuration → Identity**.
2. Click **Enable Identity**.
3. Under **Registration**, set it to **Invite only** (so random people can't sign up).
4. Under **Services**, click **Enable Git Gateway**.
5. Go to the **Identity** tab at the top and click **Invite users**. Invite your own
   email.
6. Check your email, click the invite link, and set a password.

### Step 4 — Log in and try it
1. Go to `https://your-site-name.netlify.app/admin` (or `yourdomain.com/admin` once
   your domain is connected).
2. Log in with the email/password you just set.
3. Click **New Article**, fill in the title, category, date, a short excerpt, and write
   the article. Click **Publish**.
4. Netlify rebuilds your site automatically (takes about 30–60 seconds), and your new
   article is live at `/articles/your-article-title/`.

That's it — from here on, adding an article is just: log in, click New Article, write,
publish. No code, no developer needed.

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
