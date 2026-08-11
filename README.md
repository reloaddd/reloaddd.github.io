# Field Notes — your blog

A static, no-backend blog. Six files, no build step, no framework.

```
index.html   → homepage / archive (search + tag filters)
post.html    → renders a single post (reads ?slug=... from the URL)
write.html   → the writing editor (markdown, live preview, autosave)
style.css    → all styling
app.js       → shared logic (data loading, markdown rendering, theme)
posts.json   → your published posts live here
```

## Running it locally

Just double-clicking `index.html` mostly works, but browsers block `fetch()`
for local files, so `posts.json` won't load that way. Run a tiny local server
instead:

```bash
cd field-notes
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publishing so other people can actually visit it

Pick one (all free, all static-hosting, no server to manage):

**GitHub Pages** (recommended, works well with the write.html export flow)
1. Create a new GitHub repo, push these files to it
2. Repo → Settings → Pages → set source to the `main` branch
3. Your site is live at `https://yourusername.github.io/reponame`

**Netlify**
1. Drag the whole folder onto app.netlify.com/drop
2. You get a live URL instantly, custom domain optional

**Vercel / Cloudflare Pages**
Same idea — connect the repo or drag-and-drop the folder.

## How writing a new post actually works

`write.html` gives you a full markdown editor with live preview, a
formatting toolbar, word count, autosave, and reading-time estimate. But
since there's no backend, publishing has two speeds:

- **Publish to this browser** — the post appears on your Archive page
  immediately, stored in `localStorage`. Good for drafting and previewing,
  but only visible on your device/browser.
- **Export post.json** — downloads the post as a `.json` file. Open
  `posts.json`, paste the new entry into the array, commit, and push. That's
  what makes it visible to everyone who visits the real site.

If you end up writing often and want the paste-and-push step to disappear,
the natural next upgrade is a headless git-based CMS like Decap CMS, or
moving to a static site generator (Astro / Eleventy / Hugo) that gives you
a proper "New Post" button backed by a git commit. The structure here
(one JSON object per post) will drop straight into any of those later.

## Customizing

- Colors, fonts, spacing: all CSS variables at the top of `style.css`
- Site name/logo: edit the `.brand` block in each HTML file
- Social links: edit the `<footer>` block in each HTML file
