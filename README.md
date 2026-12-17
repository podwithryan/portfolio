# Pod With Ryan: portfolio website

Your portfolio site for **https://podwithryan.ca/**. It's plain HTML, CSS and JavaScript, so there's nothing to build or install. All the content lives in two files that you edit from the free **Pages CMS** dashboard:

- `data/projects.json`: your portfolio projects
- `data/site.json`: your name, headline, photo, bio, services, contact details and social links

Pictures you upload go into `assets/images/`.

---

## What's in this folder

| File or folder | What it does |
| --- | --- |
| `index.html` | The website page |
| `assets/css/style.css` | Colours, fonts, spacing (accent colour `#e28125`) |
| `assets/js/video-embed.js` | Turns YouTube, Shorts and Vimeo links into video players |
| `assets/js/main.js` | Builds the page from your data files |
| `assets/images/` | Your uploaded pictures (plus 3 placeholder images) |
| `data/projects.json` | Your portfolio projects |
| `data/site.json` | Your site settings |
| `.pages.yml` | Tells Pages CMS which forms to show you. **This file is hidden on a Mac** (see Step 1) |
| `PAGES-CMS-SETTINGS-COPY.txt` | A visible backup copy of `.pages.yml`, only needed if the hidden file goes missing |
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

Also update the placeholder links in **Site Settings**: the Upwork and Spotify links under **Contact Section → Contact Links**, and the LinkedIn and Instagram links under **Social Media Icons**.

### Adding a new category

The filter buttons are made from the categories your projects use, so they update by themselves. To add a brand-new category to the dropdown:

1. On github.com, open your repository and click `.pages.yml`.
2. Click the pencil icon to edit.
3. Find the three category lines (`- Full Episodes`, `- Social Clips`, `- Thumbnails & Graphics`) and add a new line under them in the same style, for example `            - Audio Production` (keep the same spaces at the start).
4. Click **Commit changes**. The new category appears in the dashboard.

### The contact form

The form needs no paid service. When a visitor clicks **Send Message**, it opens their email app with their message already written and addressed to the email you set in **Site Settings → Contact Section → Email Address**. They then press Send in their email app.

---

## Good to know

- **Opening `index.html` by double-clicking won't show your projects.** Browsers block a page from reading its data files that way. Your site works normally once it's on Cloudflare.
- **Picture sizes:** a banner photo about 2000 pixels wide and thumbnails about 1280 × 720 look sharp without slowing the site down. JPG or WebP is best for photos.
- **Fonts** are Archivo Black (headlines) and Inter (everything else), both free from Google Fonts.
- **Accent colour** is `#e28125`. It's set once at the top of `assets/css/style.css` (`--accent`).
