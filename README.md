# Pod With Ryan: portfolio website

Your portfolio site for **https://podwithryan.ca/**. It's plain HTML, CSS and JavaScript, so there's nothing to build or install.

**Start with `README-UPDATES.md`.** It's your plain-English owner's manual for every update and fix. This file is the more technical background.

All the content lives in three files that you edit from the free **Pages CMS** dashboard:

- `data/projects.json`: the old video projects section (hidden for now)
- `data/podcasts.json`: the podcast tiles and each show's own page
- `data/site.json`: everything else, from your name and photo to Client Wins, Notable Guests, Services, Testimonials, the menu, contact details and social links

Pictures you upload go into `assets/images/`.

---

## What's in this folder

| File or folder | What it does |
| --- | --- |
| `README-UPDATES.md` | **Your owner's manual: how to update and fix things** |
| `index.html` | The homepage |
| `podcast.html` | The page used for every show at /podcasts/page-address |
| `assets/css/style.css` | Colours, fonts, spacing (accent colour `#e28125`) |
| `assets/js/video-embed.js` | Turns YouTube, Shorts and Vimeo links into video players |
| `assets/js/main.js` | Builds the homepage from your data files |
| `assets/js/podcasts.js` | Builds the show tiles and each show's page |
| `assets/images/` | Your uploaded pictures |
| `data/site.json` | Your site settings (almost everything on the homepage) |
| `data/podcasts.json` | Your shows and their pages |
| `data/projects.json` | The old video projects section (hidden) |
| `.pages.yml` | Tells Pages CMS which forms to show you. **This file is hidden on a Mac** (see Step 1) |
| `PAGES-CMS-SETTINGS-COPY.txt` | A visible backup copy of `.pages.yml`, only needed if the hidden file goes missing |
| `_redirects` | Sends /podcasts/... addresses to the show page, and old addresses to new ones |
| `wrangler.jsonc` | Tells Cloudflare to publish this folder as your site |
| `robots.txt`, `sitemap.xml` | Help Google find your site |

---

## Beginner setup checklist

### Step 1: Put the files on GitHub (about 10 minutes)

1. Unzip `podwithryan-site.zip` on your computer.
2. **On a Mac, show hidden files first:** open the unzipped folder in Finder and press **Command + Shift + .** (the full stop key). A file called `.pages.yml` appears. Without this, it won't get uploaded and the dashboard won't work. (On Windows, files that start with a dot already show.)
3. Go to **github.com** and sign in (or create a free account).
4. Click the **+** at the top right, then **New repository**.
5. Name it something like `podwithryan-site`. Public or Private both work. Leave everything else as it is and click **Create repository**.
6. On the next page, click the link **uploading an existing file**.
7. Open your unzipped folder, select **everything inside it** (including `.pages.yml`, `assets`, `data` and `index.html`) and drag it all into the GitHub page. Drag the *contents*, not the folder itself, so `index.html` ends up at the top level.
8. Wait for the uploads to finish, then click **Commit changes**.
9. Check the list of files on GitHub: you should see `.pages.yml`, `assets`, `data`, `index.html` and the others at the top level.

> **If `.pages.yml` is missing on GitHub:** click **Add file → Create new file**, type `.pages.yml` as the name, open `PAGES-CMS-SETTINGS-COPY.txt` on your computer, copy everything in it, paste it into GitHub and click **Commit changes**.

### Step 2: Publish it with Cloudflare Pages (about 10 minutes)

1. Go to **dash.cloudflare.com** and sign in (or create a free account).
2. In the left menu, open **Workers & Pages**, then click **Create application**.
3. Choose the **Pages** option (it may say **Get started** or **Continue to Pages**), then **Import an existing Git repository**.
4. Choose **GitHub**, allow Cloudflare to see your repository, pick `podwithryan-site`, and click **Begin setup**.
5. On the build settings screen:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** leave it **empty**
   - **Build output directory:** `/`
6. Click **Save and Deploy**. After a minute you get a free address ending in `.pages.dev`. Open it to see your site.
7. **Connect your domain:** in your new Pages project, open the **Custom domains** tab, click **Set up a custom domain**, type `podwithryan.ca` and follow the steps on screen.
   - If you bought the domain through Cloudflare, it connects by itself.
   - If you bought it somewhere else, Cloudflare shows you one or two settings to copy into your domain company's website. It can take up to a day to start working.
   - Repeat for `www.podwithryan.ca` if you want that address to work too.

### Step 3: Make your first edit in Pages CMS (about 5 minutes)

1. Go to **app.pagescms.org** and click **Sign in with GitHub**.
2. When asked, allow Pages CMS to access your `podwithryan-site` repository (choose **Only select repositories** and pick it).
3. Open the repository. On the left you'll see **Portfolio Projects**, **Site Settings** and **Media**.
4. Click **Site Settings → Top Banner → Banner Photo** and drag in your own photo from your computer.
5. Click **Save**. Pages CMS saves the change to GitHub, and Cloudflare updates your live site by itself in about a minute.

That's it. From now on you only use **app.pagescms.org**.

---

## Everyday editing

### Add a portfolio project

1. In Pages CMS, open **Portfolio Projects** and click **Add an entry** (the + button at the bottom of the list).
2. Fill in:
   - **Project Title**
   - **Category**: picks which filter button it appears under
   - **Format / Aspect Ratio**:
     - *Widescreen Video (16:9)*: full episodes and trailers
     - *Vertical Clip / Reel (9:16)*: Shorts, Reels and TikToks
     - *Image / Graphic*: thumbnails and social graphics
   - **Video URL**: paste the normal link from your browser's address bar. These all work:
     - `https://www.youtube.com/watch?v=...`
     - `https://youtu.be/...`
     - `https://www.youtube.com/shorts/...` (always shown as vertical)
     - `https://vimeo.com/123456789` (and private links like `https://vimeo.com/123456789/abc123`)
   - **Image**: drag a picture in from your computer (for Image / Graphic projects)
   - **External Link** (optional): where a click on the image or the button should go. It opens in a new tab.
   - **Short Description**, **Client** and **Your Role** (optional)
3. Click **Save**.

### Reorder, hide or delete projects

- **Reorder:** drag projects up or down in the list. The order in the dashboard is the order on your site.
- **Hide without deleting:** switch off **Show on website**.
- **Delete:** use the project's menu or bin icon, then **Save**.

### Replace the 3 sample projects

The site comes with 3 sample projects so you can see the layout. Their video links are placeholders (`XXXXXXXXXXX`), so the players say the video is unavailable until you paste your real links. The thumbnail's link goes to `example.com`. Swap in your own links, pictures and wording, or delete the samples.

### Adding a new category

Type the new category name in a project's **Category** box. Projects with the same category share one filter button, and a new button appears by itself. No code to edit.

### The contact form

The form needs no paid service. When a visitor clicks **Send Message**, it opens Gmail with their message already written and addressed to the email you set in **Site Settings → Contact Section → Email Address**. A link under the form lets them use their own email app instead. They then press Send.

---

## Good to know

- **Opening `index.html` by double-clicking won't show your projects.** Browsers block a page from reading its data files that way. Your site works normally once it's on Cloudflare.
- **Picture sizes:** a banner photo about 2000 pixels wide and thumbnails about 1280 × 720 look sharp without slowing the site down. JPG or WebP is best for photos.
- **Fonts** are Archivo Black (headlines) and Inter (everything else), both free from Google Fonts.
- **Accent colour** is `#e28125`. It's set once at the top of `assets/css/style.css` (`--accent`).
