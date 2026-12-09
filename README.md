# Dope Chart Tool — put it online with GitHub Pages

This folder has everything you need to put the Dope Chart Tool online for free with **GitHub Pages**.
Once it's online you can open it on your iPhone, iPad, Mac, PC or Android, and add it to your iPhone
Home Screen so it opens like an app. After the first load it also works **offline**.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The app itself (the same app as `range-app.html`, plus the pieces below) |
| `manifest.webmanifest` | Tells phones the app's name, icon and colors when you add it to the Home Screen |
| `sw.js` | The "service worker": saves the app on the device so it works offline |
| `icons/` | App icons (Home Screen icon and install icons) |
| `.nojekyll` | Tells GitHub to serve the files exactly as they are (don't delete it) |
| `README.md` | These instructions |

---

## Part 1 — Put the app on GitHub (one time, about 5 minutes)

1. Go to **https://github.com** and sign in (or create a free account).
2. Click the **+** in the top-right corner → **New repository**.
3. **Repository name:** `range-calculator`
4. Choose **Public**. (A free GitHub account can only use GitHub Pages with a **public** repo.
   Anyone could see the files, but not your saved profiles — those stay on each device.)
5. Leave the other options as they are and click **Create repository**.
6. On the new repo page, click **Add file** → **Upload files**.
   (If you see "uploading an existing file" link instead, click that.)
7. Open this folder on your computer and select **everything inside it**:
   `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `README.md`, and the **`icons`** folder.
   Drag them all into the GitHub upload box.
   - Tip: drag the **contents** of the folder, not the folder itself, so `index.html` ends up at the
     top level of the repo (not inside a sub-folder).
   - If your computer hides `.nojekyll` (files starting with a dot), turn on hidden files:
     Mac Finder: **Cmd + Shift + .**
8. Scroll down and click **Commit changes**.

## Part 2 — Turn on GitHub Pages

1. In your repo, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
5. Wait a minute or two, then refresh the page. GitHub shows your site address:
   **`https://USERNAME.github.io/range-calculator/`** (USERNAME = your GitHub user name).

## Part 3 — Add it to your iPhone Home Screen

1. Open **Safari** on the iPhone and go to `https://USERNAME.github.io/range-calculator/`.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.
4. The **Dope Chart** icon appears on your Home Screen and opens full-screen like an app.

(Android: open the address in Chrome → menu ⋮ → **Add to Home screen** / **Install app**.)

---

## Offline use

- Open the app **once while online**. The service worker then saves it on that device.
- After that it opens without internet, including from the Home Screen icon.
- Your saved inputs and load profiles are stored on the device, so they are there offline too.

## Saved load profiles: each device is separate

Load profiles are saved **in the browser on each device**. A profile saved on your computer does **not**
automatically appear on your iPhone (and the other way round).

To copy profiles between devices:

1. On the device that has the profiles, open **Rifle & Load** → **Export .json**.
   This saves `dope-chart-profiles.json`.
2. Get that file onto the other device, for example by emailing it to yourself, AirDrop, or iCloud Drive.
3. On the other device, open **Rifle & Load** → **Import .json** and choose the file.
   New profiles are added; profiles with the same name are replaced.

## Updating the app later

1. On GitHub, open your repo → **Add file** → **Upload files** → upload the new `index.html`
   (and any changed icons) → **Commit changes**.
2. The service worker checks online for a new `index.html` every time the app loads, so the update
   usually shows up on the next open (if it doesn't, close and reopen the app).
3. Only if you also change `sw.js` or the icons and want to be sure every device refreshes:
   open `sw.js` on GitHub (pencil icon ✎ to edit), change `var CACHE_VERSION = 'v1';` to `'v2'`
   (then `'v3'`, …) and click **Commit changes**.

## Using the single file without GitHub

`index.html` also works if you open it directly from your computer (double-click it). The offline
service worker is skipped in that case, which is fine because the file is already on your computer.
