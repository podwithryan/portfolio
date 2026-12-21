# Your owner's manual for podwithryan.ca

This is your plain-English guide to keeping your site up to date yourself. You never need to touch code. Everything you see on the site is changed in **Pages CMS**, a free website that edits your site for you.

**The short version:**

1. Go to **app.pagescms.org** and sign in with your GitHub account.
2. Open your site (**podwithryan / portfolio**).
3. Change what you want in the forms on the left.
4. Press **Save**.
5. Wait 1 to 2 minutes, then refresh podwithryan.ca.

That's it. The rest of this guide covers each kind of change step by step, and what to do if something looks wrong.

---

## Contents

1. [How your site works, in one minute](#1-how-your-site-works-in-one-minute)
2. [Where to find each part of the site](#2-where-to-find-each-part-of-the-site)
3. [Notable Guests: add, edit, reorder or remove](#3-notable-guests-add-edit-reorder-or-remove)
4. [Portfolio shows: add or edit a show and its page](#4-portfolio-shows-add-or-edit-a-show-and-its-page)
5. [Videos: YouTube, Shorts and Vimeo](#5-videos-youtube-shorts-and-vimeo)
6. [Images: uploading, swapping and good sizes](#6-images-uploading-swapping-and-good-sizes)
7. [The video projects section and its filter buttons](#7-the-video-projects-section-and-its-filter-buttons)
8. [Everything else on the homepage](#8-everything-else-on-the-homepage)
9. [Text tricks](#9-text-tricks)
10. [When your changes show up](#10-when-your-changes-show-up)
11. [Uploading a new version of the site files to GitHub](#11-uploading-a-new-version-of-the-site-files-to-github)
12. [Troubleshooting](#12-troubleshooting)
13. [What still needs a developer](#13-what-still-needs-a-developer)
14. [Please don't](#14-please-dont)

---

## 1. How your site works, in one minute

- Your site's files live on **GitHub** (github.com/podwithryan/portfolio). Think of GitHub as the filing cabinet.
- **Cloudflare** shows those files to the world at podwithryan.ca. Every time something changes on GitHub, Cloudflare updates the live site by itself.
- **Pages CMS** is the friendly front door to the filing cabinet. When you press Save, it puts your change into GitHub for you, and Cloudflare does the rest.
- All your words, numbers, links and picture choices are kept in three files: **Site Settings** (almost everything on the homepage), **Podcasts** (your show tiles and each show's own page) and **Portfolio Projects** (an older video section, hidden for now). You only ever see them as forms.
- Every picture you upload goes into the **assets/images** folder on GitHub.

---

## 2. Where to find each part of the site

Open **app.pagescms.org**, then your site. The menu on the left has three areas. Here's where each part of the page lives:

| What you see on the site | Where to change it in Pages CMS |
| --- | --- |
| Your name in the top left | Site Settings → **Logo Text (top left)** |
| The menu (orange button, top right) | Site Settings → **Menu** |
| The small grey section name next to your name while scrolling | Site Settings → **Section Names** |
| Big photo, your name, headline and the two buttons | Site Settings → **Top Banner** |
| Client Wins cards | Site Settings → **Client Wins (cards below the banner)** |
| "Book a free discovery call" and the other small orange buttons | Site Settings → **Reach Out Buttons** |
| The big intro text ("I turn your conversations…") | Site Settings → **Intro Statement** |
| Services cards | Site Settings → **Services Section Title** and **Services** |
| The two "why me" cards (✕ and ✓) | Site Settings → **Comparison (two cards at the end of Services)** |
| Notable Guests | Site Settings → **Notable Guests (cards above Portfolio)** |
| The Portfolio heading and sentence above your show tiles | Site Settings → **Portfolio Section (podcast grid)** |
| The show tiles and each show's own page | **Podcasts** (left menu) |
| Words used on every show page (TLDR:, ← All podcasts) | Site Settings → **Podcast Page Wording** |
| What clients say | Site Settings → **Testimonials** |
| About ("Hi, I'm Ryan.") | Site Settings → **About (section above Contact)** |
| Contact details, links, form wording | Site Settings → **Contact Section** |
| The Upwork stars badge | Site Settings → **Upwork Rating Badge** |
| Footer icons (LinkedIn, Upwork) | Site Settings → **Social Media Icons (footer)** |
| Footer words ("All rights reserved") | Site Settings → **Footer Text** |
| The words in Google results and the browser tab | Site Settings → **Google & Browser Tab** |
| The older video section with 16:9 and 9:16 videos and filter buttons (hidden now) | **Portfolio Projects** (left menu), switched on in Site Settings → **Old Portfolio Section** |

**Tip:** Site Settings is one long form. Use your browser's search (Cmd+F on a Mac, Ctrl+F on Windows) to jump to a heading.

---

## 3. Notable Guests: add, edit, reorder or remove

You'll find them in **Site Settings → Notable Guests (cards above Portfolio) → Guests**.

### Add a guest

1. Scroll to the bottom of the **Guests** list and click **Add an entry** (the + button).
2. **Guest Photo:** click the photo box, then upload a picture from your computer (or pick one you uploaded before). A square headshot works best. It shows as a circle, so leave a little space around the head.
3. **Guest Name:** for example `Forrest Galante`.
4. **Highlight:** type it exactly as it should show, for example `3.1M+ followers` or `Founder of Ritz-Carlton`.
5. **Show Name:** for example `Where We Go Next`. The site adds "Featured on" in front of it.
6. **Episode Link (optional):** paste the episode or clip link. Clicking the card opens it in a new tab. Leave it empty if the card shouldn't be clickable.
7. Press **Save**.

### Edit a guest

Click the guest's row to open it, change what you want, then **Save**.

### Change the order

Drag a guest up or down by the handle on the left of its row, then **Save**.

How the rows work: guests show in two rows. With six or more guests, the top row gets the smaller half and the first half of the list goes on top. So with 9 guests, the first 4 in your list are on top and the next 5 are below. Phones show the same two rows and scroll sideways.

### Remove a guest

Open the guest's menu (the three dots or the bin icon on its row), choose **Remove**, then **Save**.

### Change the "Featured on" words

**Notable Guests → Words before the show name.** Leave it empty to show just the show name.

---

## 4. Portfolio shows: add or edit a show and its page

Your Portfolio grid is made of show tiles. Each tile opens that show's own page at **podwithryan.ca/podcasts/page-address**. You'll find them all under **Podcasts** in the left menu.

### Add a new show

1. Click **Podcasts**, then **Add an entry** at the bottom of the list.
2. **Podcast Name:** the show's name.
3. **Tile Image:** a square picture, about 1000 × 1000 pixels (cover art works well).
4. **Page Address:** the end of the page's web address, in lowercase with dashes instead of spaces. For example `my-new-show` makes podwithryan.ca/podcasts/my-new-show. Leave it empty to make one from the name.
5. **Featured:** switch it on to put the show among the larger tiles in the top row. Four featured shows fit best.
6. Fill in whatever you want on its page (each field is optional unless it says otherwise):
   - **Page Headline:** the big bold line at the top, usually a result.
   - **TLDR Line** and **Bonus Stats Line**.
   - **YouTube Link**, **Video Shape**, **Spotify Link** and **Spotify Player Position** (see section 5).
   - **Credits:** one row each, like Role `Client` and Name `Sylvis Capital`. A row whose role is **Client** shows in orange. **Link (optional)** makes the name clickable.
   - **About This Project:** your story. Leave an empty line between paragraphs.
   - **Image under the TLDR**, **Image near the bottom**, **Extra Images** (three across), each with optional links and descriptions.
   - **Link Address** and **Link Text:** for example the show's website.
7. Press **Save**.

### Change the order of the tiles

Drag shows up or down in the **Podcasts** list, then **Save**. The order in the list is the order on the page.

### Hide a show without deleting it

Open the show and switch off **Show on website**, then **Save**. Its tile and page both disappear. Switch it back on any time.

### Change what the hover says

**Hover Title** is the text on the orange square when someone points at a tile. Leave it empty to use the show's name.

### Careful with Page Address

Once people have a show's link, don't change its **Page Address**. The old link would stop working.

---

## 5. Videos: YouTube, Shorts and Vimeo

You never need embed codes. Paste the normal link and the site turns it into a player.

### How to copy the right link

- **YouTube or Shorts:** on the video, press **Share**, then **Copy**. Or copy the address from your browser's address bar.
- **Vimeo:** on the video, press **Share**, then copy the link. For an unlisted (private link) video, copy the whole link including the extra code at the end, like `vimeo.com/123456789/abcdef1234`.

### Links that work

All of these work, with or without the `https://` at the start:

- `https://www.youtube.com/watch?v=VIDEO-ID` (extra bits like `&list=` or `&si=` are fine)
- `https://youtu.be/VIDEO-ID` and `https://youtu.be/VIDEO-ID?t=90` (the video starts at 90 seconds)
- `https://www.youtube.com/shorts/VIDEO-ID` (always shows as a tall 9:16 player)
- `https://www.youtube.com/live/VIDEO-ID`, `m.youtube.com` and `music.youtube.com` links
- `https://vimeo.com/123456789` and unlisted `https://vimeo.com/123456789/abcdef1234`
- `https://vimeo.com/showcase/1111111/video/123456789`, `vimeo.com/channels/…`, `vimeo.com/manage/videos/…` and `player.vimeo.com/video/…`
- If you only have a full embed code (it starts with `<iframe`), pasting it also works. The site picks the link out of it.

Links that **won't** play: a YouTube channel or playlist page, a TikTok or Instagram link, or anything that isn't a single YouTube or Vimeo video.

### Where videos go

- **On a show's page (Podcasts):** **YouTube Link** plays under the TLDR. **Second YouTube Link** plays near the bottom. Vimeo links work in both.
- **Video Shape** on a show's page: choose **Vertical (9:16)** for a tall phone video. Shorts links are always tall, whatever you choose.
- **Spotify:** in Spotify press **Share**, then **Copy link to episode**, and paste it into **Spotify Link**. **Spotify Player Position** picks Below credits, Below TLDR or At the bottom. **Second Spotify Link** adds another player after the story.
- **In the video projects section (Portfolio Projects):** see section 7.

### Change or remove a video

Paste a new link over the old one, or empty the field to hide the player, then **Save**.

---

## 6. Images: uploading, swapping and good sizes

### How uploading works

1. Click any picture box in a form (for example **Guest Photo** or **Tile Image**).
2. Upload a picture from your computer, or pick one you uploaded before. Pages CMS saves it into the **assets/images** folder on GitHub and fills in the picture's address for you, starting with `/assets/images/`.
3. Press **Save** on the form. The picture isn't on the site until you save the form it belongs to.

Pages CMS tidies the file name for you, so `My Photo (1).JPG` becomes a safe web name. You can also browse, upload and delete pictures from **Media** in the left menu.

### Picture types that work

JPG, PNG, WebP, GIF, SVG and AVIF, up to 15 MB each. Pages CMS won't accept other types.

**iPhone photos (HEIC):** these don't show in most browsers, so Pages CMS won't take them. On a Mac, open the photo in Preview and choose **File → Export → JPEG**. Or on the iPhone, go to **Settings → Camera → Formats → Most Compatible** so new photos save as JPG.

### Good shapes and sizes

| Where | Shape | Good size |
| --- | --- | --- |
| Banner photo (Top Banner) | Wide | At least 1920 pixels wide |
| Show tiles (Tile Image) | Square | About 1000 × 1000 |
| Guest photos | Square | At least 400 × 400 (shows as a circle) |
| Testimonial photos | Square, face centred | At least 240 × 240 |
| YouTube thumbnails (Extra Images) | 16:9 | 1280 × 720 |
| Reel or stats tiles (Extra Images) | Tall 9:16 | 1080 × 1920 |
| Graphic under the TLDR | Wide | At least 1600 pixels wide |
| Comparison logo | Wide PNG with a see-through background | Any |

Keep files under about 1 MB where you can, so pages load fast. Use JPG for photos and PNG for logos.

### Swap a picture

Upload the new picture **with a new file name** (for example `kari-dern-2.jpg`), pick it in the form, and **Save**. Browsers remember pictures, so reusing the same name can make the old one hang around for a while.

---

## 7. The video projects section and its filter buttons

This is the older **Portfolio Projects** section, with video players in 16:9 or 9:16 and filter buttons. **It's switched off right now** and holds 3 sample projects with placeholder videos, so replace or delete those before switching it on.

### Switch the section on or off

Site Settings → **Old Portfolio Section (video projects, hidden)** → **Show this section**, then **Save**. When it's on, its menu link shows too, if you've added one in **Menu**.

### Add a project

1. Click **Portfolio Projects** in the left menu, then **Add an entry**.
2. **Project Title.**
3. **Category:** this makes the filter buttons. Projects with the same category share one button. Type it the same way each time. The ones in use are `Full Episodes`, `Social Clips` and `Thumbnails & Graphics`. Type a new name and a new filter button appears by itself.
4. **Format / Aspect Ratio:**
   - **Widescreen Video (16:9)** for a normal YouTube or Vimeo video.
   - **Vertical Clip / Reel (9:16)** for a tall video. Shorts links are always tall.
   - **Image / Graphic** for a picture, like a thumbnail you designed.
5. **Video URL:** paste a YouTube, Shorts or Vimeo link (see section 5). Leave it empty for a picture.
6. **Image:** for picture projects, or as a backup when there's no video.
7. **External Link** and **Button Text (optional):** adds a button that opens a link in a new tab.
8. **Short Description**, **Client** and **Your Role**.
9. **Show on website:** switch off to hide a project without deleting it.
10. Press **Save**.

The **All** button is always first. Change its wording in Site Settings → **Old Portfolio Section** → **Text on the "All" filter button**. Drag projects in the list to change their order.

---

## 8. Everything else on the homepage

All of these are in **Site Settings**. Open the heading, change the words, press **Save**.

- **Top Banner:** your name, headline, banner photo, a short description of the photo (for people using screen readers), and the wording on the two buttons.
- **Client Wins:** each card has Show Name, Big Stat (the first word shows big in orange, the rest under it, so `665K views` works well), Main Line, Small Line and Link (for example `/podcasts/lets-go-there`). **Link Text at the bottom of each card** changes "See the work →".
- **Intro Statement:** the big text. See section 9 for the orange highlight.
- **Services:** add, edit, drag or remove services. The numbers (01, 02…) add themselves.
- **Comparison:** the two "why me" cards. Each row is one line in both cards. **Right Card Logo** is the orange PODWITHRYAN logo; remove it to show the heading text instead.
- **Testimonials:** quote, name, role and show, optional photo and link. **Show this section** hides it all. Two or three cards look best.
- **About:** Big Headline, Big Statement (with orange highlights), an optional TLDR line and your Bio.
- **Contact Section:** title, city, email address (the form sends messages here), the button text, your Contact Links (Upwork, Spotify), and the form wording: the three box labels, the small note under the form, its link text, and how the email subject starts.
- **Upwork Rating Badge:** stars, number of reviews (optional), highlight like `100% Job Success`, and the link. **Show the badge** hides it.
- **Reach Out Buttons:** the wording of the three small orange buttons (leave one empty to hide it). **Booking Link** is your Calendly link. **Buttons that open the booking link** picks which buttons open Calendly in a new tab. The others scroll to Contact.
- **Menu:** each line has **Link Text** and **Goes to** (pick the section). Drag to reorder. A link to a hidden section is left out by itself.
- **Section Names:** the small name shown next to yours at the top of the screen while someone scrolls through each section.
- **Social Media Icons (footer):** pick a platform (LinkedIn, Instagram, YouTube, TikTok, X, Spotify, Vimeo, Upwork, Email or Other website) and paste its link. Drag to reorder.
- **Footer Text:** the words after "© Ryan Thompson."
- **Google & Browser Tab:** **Page Title** and **Short Description** show in Google results and on the browser tab. See the note in section 13 about link previews on social media.
- **Podcast Page Wording:** the "TLDR:", "BONUS STATS:", "Podcast Website" and "← All podcasts" words used on every show page, plus the message someone sees if they open a show address that doesn't exist.

---

## 9. Text tricks

- **Orange highlight:** put square brackets around words, like `[Special Olympics]`. Works in the Intro Statement and the About Big Statement.
- **Italics:** put stars around words, like `*for*`. Works in the Intro Statement, the About Big Statement, a show's About This Project and a testimonial's Role and Show (that's how the podcast names there are in italics, for example `Host, *Business Casual Podcast*`).
- **New paragraph:** leave one empty line between paragraphs.
- **Hide something:** leave its field empty. For example, an empty TLDR line disappears.
- Always close what you open. `[Special Olympics` without the closing bracket shows on the page exactly as typed.
- When pasting from Word or Google Docs, paste as plain text: **Cmd+Shift+V** on a Mac or **Ctrl+Shift+V** on Windows.
- Links should start with `https://`. Links to your own pages can start with `/`, like `/podcasts/here-for-the-truth`.

---

## 10. When your changes show up

1. After you press **Save**, Cloudflare updates the site. It usually takes **1 to 2 minutes**, sometimes up to 5.
2. Open podwithryan.ca and do a **hard refresh**: **Cmd+Shift+R** on a Mac, **Ctrl+F5** on Windows. Or open the site in a private (incognito) window.
3. On a phone, close the tab and open the site again.

**Want to see the progress?** On github.com/podwithryan/portfolio, look next to the latest change near the top of the file list: a yellow dot means Cloudflare is still working, a green tick means it's live, and a red ✕ means something went wrong (see section 12). You can also check in Cloudflare: **dash.cloudflare.com → Workers & Pages → portfolio → Deployments**.

---

## 11. Uploading a new version of the site files to GitHub

You'll only need this if someone sends you an updated copy of the site's files (for example a new zip). Everyday changes never need this.

### Before you start: protect your content

Your words, guests and shows live in the three files inside the **data** folder: `site.json`, `podcasts.json` and `projects.json`. Pages CMS has been updating these on GitHub every time you saved. **A copy from a zip may be older than what's live.** So unless you've been told to replace them, **don't upload the data folder**. Upload only the files you were told changed.

### Upload the files

1. Unzip the new version on your computer.
2. **On a Mac, show hidden files:** open the folder in Finder and press **Cmd+Shift+.** (the full stop key). A file called `.pages.yml` appears. It controls your Pages CMS forms, so if it changed, it needs uploading too. Press the same keys again to hide them.
3. Go to **github.com/podwithryan/portfolio** and sign in.
4. **To replace files in the main folder** (like `index.html` or `.pages.yml`): click **Add file → Upload files**, drag the files in, and click **Commit changes**. A file with the same name is replaced.
5. **To replace files inside a folder** (like `assets/js/main.js`): first click into that folder on GitHub (click **assets**, then **js**). Then click **Add file → Upload files**, drag the new files in, and click **Commit changes**. Files land in whichever folder you're in.
6. Or drag a whole folder (like **assets**) onto the upload page while you're in the main folder. GitHub keeps the folders inside it, and replaces files with the same names.
7. Wait 1 to 2 minutes and check the site (section 10).

### If `.pages.yml` won't upload

Click **Add file → Create new file**, type `.pages.yml` as the name, open `PAGES-CMS-SETTINGS-COPY.txt` from the new version, copy everything in it, paste it into GitHub and click **Commit changes**. (To replace an existing one, click `.pages.yml` on GitHub, click the pencil to edit, select everything, paste the new text, and **Commit changes**.)

### Undo an upload

On GitHub, click **Commits** (the clock icon near the top of the file list). Click the commit you want to undo. Open each file it changed, click **History**, find the version before, click **⋯ → View file**, then copy that text into the current file with the pencil icon and **Commit changes**. If the whole site is broken and you need it back fast, see "The whole site looks broken" in section 12.

---

## 12. Troubleshooting

### My change isn't showing

1. Wait 2 to 5 minutes, then do a hard refresh (section 10) or use a private window.
2. Check that you pressed **Save** in Pages CMS. A change isn't kept until you do.
3. On GitHub, look for the green tick next to the latest change (section 10). Yellow means wait a little longer.

### An image doesn't load (a blank space or broken picture icon)

1. **Was the form saved?** Uploading alone doesn't place a picture. Pick it in the picture box, then **Save** the form.
2. **Is it an iPhone HEIC photo?** Convert it to JPG first (section 6).
3. **Is it a very large file?** Anything over 15 MB is refused. Make it smaller (Preview → Tools → Adjust Size on a Mac) and upload again.
4. **Did you type the address by hand?** Addresses must match the file name exactly, including capitals: `/assets/images/guests/Kari.jpg` and `/assets/images/guests/kari.jpg` are different. Pick the picture from the picture box instead of typing.
5. **Still the old picture?** Upload it with a new file name and pick that (section 6).
6. **Check it's on GitHub:** open github.com/podwithryan/portfolio → **assets** → **images** and look for the file.

### A video doesn't show, or says "Video unavailable"

1. **The box says "Paste a YouTube or Vimeo link":** the link wasn't recognised. Use the video's **Share** link (section 5). Channel, playlist, TikTok and Instagram links don't work.
2. **The player shows but says "Video unavailable" or "This video can't be played here":** the video's owner has turned off playing on other websites, or the video is private, age-restricted or deleted. In YouTube Studio, open the video → **Details → Show more → Allow embedding**. Private videos never play elsewhere; set them to **Unlisted** instead.
3. **Vimeo says "Sorry, because of its privacy settings":** in Vimeo, open the video's **Share** or **Privacy** settings and allow it to be embedded on `podwithryan.ca` (or anywhere). For unlisted videos, paste the whole link including the code at the end.
4. **The video is the wrong shape:** on a show's page, set **Video Shape**. In the video projects section, set **Format / Aspect Ratio**.
5. **It plays at the wrong spot:** remove `?t=…` or `&t=…` from the end of the link.

### Spotify player doesn't show

Use the **Share → Copy link to episode** link. It looks like `https://open.spotify.com/episode/…`. Show, playlist, track and album links work too. Podcast links from Apple Podcasts or other apps don't.

### Cloudflare is taking a while

Usually it's done in 1 to 2 minutes. If it's been more than 10:

1. On github.com/podwithryan/portfolio, check the mark next to the latest change. A red ✕ means Cloudflare hit a problem. Click it, then **Details**, to see the message.
2. In **dash.cloudflare.com → Workers & Pages → portfolio → Deployments**, check the newest one. If it failed, try saving any small change in Pages CMS again to give it a fresh start.
3. Cloudflare sometimes has a slow day. Its status page is **cloudflarestatus.com**.

### Pages CMS won't save, or shows an error

1. **"The file has been changed" or a conflict message:** someone (or another browser tab of yours) saved the same file. Copy your new text somewhere safe, reload the page, and make the change again.
2. **You're signed out or it asks for permissions:** sign out and back in with GitHub. If it asks to allow access to the **portfolio** repository, allow it.
3. **A required field is empty:** fields like **Podcast Name** and **Project Title** must be filled. Pages CMS points to the box.
4. **Page Address won't save:** use only lowercase letters, numbers and dashes.
5. **The forms are missing or say no configuration:** the `.pages.yml` file is missing or damaged on GitHub. Put it back from `PAGES-CMS-SETTINGS-COPY.txt` (section 11).

### A section disappeared from the homepage

Sections hide themselves when they have nothing to show. Check that the list isn't empty (for example Guests or Result Cards), and that **Show this section** or **Show on website** is switched on.

### The whole site looks broken or blank

Most likely a recent save or upload changed something it shouldn't have. Two ways back:

- **Quickest:** in **dash.cloudflare.com → Workers & Pages → portfolio → Deployments**, find the last version that worked and choose **Rollback**. The site goes back straight away. Then fix the cause on GitHub, or the next save brings the problem back.
- **On GitHub:** undo the change as described at the end of section 11.

---

## 13. What still needs a developer

Everything you can see as words, numbers, links, pictures and videos can be changed in Pages CMS. A few things are part of the site's design, so they need someone who works with code:

- **The order of whole sections** on the homepage (for example moving Testimonials above Services). You can hide sections and reorder everything *inside* them, but not swap the sections themselves.
- **Colours, fonts, spacing and layout.**
- **A brand-new kind of section** the site doesn't have yet.
- **A social icon for a platform** not in the list (the list has LinkedIn, Instagram, YouTube, TikTok, X, Spotify, Vimeo, Upwork, Email and Other website).
- **Link previews on social media and in messages.** When someone shares podwithryan.ca on LinkedIn, Facebook or in a text, the preview's title and description come from the site's code, not from Pages CMS. Right now they match your current Google title. If you change **Google & Browser Tab** a lot, the preview will still show the old wording until a developer updates it.

---

## 14. Please don't

- Don't rename, delete or edit `.pages.yml`, `wrangler.jsonc`, `_redirects` or anything in **assets/js** or **assets/css**. They're what makes the site work.
- Don't upload an old **data** folder over your current one (section 11).
- Don't change a show's **Page Address** once people have its link.
- Don't delete pictures from **Media** that are still in use. The spot on the site goes blank.

**You're all set.** Every change is a form, a Save, and a minute's wait.
