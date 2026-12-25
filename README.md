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
| `setups.csv` | The built-in rifle/scope/load setups (edit it to add rifles — see *Built-in rifle setups* below) |
| `bullets.csv` | The bullet library offered in the **Pick a bullet…** lists of Compare ammo (see *Bullet library* below) |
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
   `index.html`, `manifest.webmanifest`, `sw.js`, `setups.csv`, `bullets.csv`, `.nojekyll`, `README.md`, and the **`icons`** folder.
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


---

## Built-in rifle setups: `setups.csv`

The **Load profile** list starts with the **built-in setups**. They come from `setups.csv`, a plain
spreadsheet file that sits next to `index.html`. One row = one rifle/scope/load setup.
It ships with two rows: **Sig Cross + Mark 5HD** (120 TTSX, MIL) and **Sig 556 SWAT + Tango-MSR 1-10x28 BDC10** (62 gr TSX BT, MOA).

### Add or change a setup

1. Open `setups.csv` in Excel, Numbers or Google Sheets (or download your current list from the app with
   **Rifle & Load → Export CSV**, which writes the same format and includes your own saved profiles).
2. Copy an existing row and change the values. Keep the first (header) row exactly as it is.
   Leave a cell empty only where the glossary says empty is OK.
3. Save it as **CSV** with the name `setups.csv` (Excel: *File → Save As → CSV UTF-8*; Numbers: *File → Export To → CSV*).
4. On GitHub: open the repo → **Add file → Upload files** → drop `setups.csv` → **Commit changes**.
5. Reopen the app (online once). The new rows appear under *Built-in setups (setups.csv)* on every device.
   The app always checks for a fresh `setups.csv` when online and keeps the last copy for offline use.

Notes
- Your own saved profiles (Save / Save As) stay on each device. If one has the **same name** as a built-in row, yours is shown instead of the built-in.
- Built-in rows can't be deleted or overwritten from the app. **Save my copy** saves your edits as your own profile.
- **Import CSV** (in Rifle & Load) adds the rows of any setups CSV as your own profiles on that device. Use it on the iPhone or offline
  (for example from the Files app) when you don't want to upload to GitHub.
- When you open `index.html` / `range-app.html` straight from a folder (file://), browsers don't let it read `setups.csv`,
  so it uses the copy built into the HTML. Use **Import CSV** there.
- The row with `default` = `yes` loads the first time the app is opened on a device. After that, **Set as default** in the app decides.

### Column glossary

| Column | Meaning | Example |
|---|---|---|
| `name` | Name shown in the Load profile list (must be unique) | Sig 556 SWAT + Tango-MSR 1-10x28 BDC10 |
| `rifle` | Rifle description | Sig 556 SWAT 16in |
| `scope` | Scope description | Sig Tango-MSR 1-10x28 SFP BDC10 |
| `reticle` | Reticle drawn in the scope view: `MIL_PR2` (Leupold PR2-MIL, FFP) or `BDC10` (Sig BDC10, SFP, true at 10×) | BDC10 |
| `units` | Turret / readout units: `MIL` or `MOA` (true MOA, 1.047 in @ 100 yd) | MOA |
| `click_value` | One turret click, in `units` | 0.1 (MIL) / 0.25 or 0.5 (MOA) |
| `elev_travel` | Elevation you can dial up from zero, in `units` | 30 |
| `mag_min`, `mag_max` | Scope magnification range (×). Sets the range of the **Mag** zoom in Compare ammo. Leave empty to read it from the scope name (e.g. `1-10x28`) | 1 and 10 |
| `sight_height_in` | Center of bore to center of scope, inches | 2.6 |
| `caliber` | Cartridge (text) | 5.56x45 NATO |
| `bullet` | Bullet (text) | Barnes 62gr TSX BT |
| `weight_gr` | Bullet weight, grains | 62 |
| `diameter_in` | Bullet diameter, inches (stability) | 0.224 |
| `length_in` | Bullet length, inches (stability) | 0.942 |
| `bc` | Ballistic coefficient | 0.287 |
| `drag_model` | `G1` or `G7` (must match the BC) | G1 |
| `muzzle_velocity_fps` | Muzzle velocity at the zero temperature, fps | 3000 |
| `barrel_in` | Barrel length, inches | 16 |
| `twist_in` | Twist, inches per turn (1:7 → 7) | 7 |
| `twist_dir` | `RH` or `LH` | RH |
| `suppressor` | `yes` / `no` | no |
| `supp_mv_change_fps` | Velocity change with the can on, fps (used when suppressor = yes) | 0 |
| `mv_temp_fps_per_F` | Powder temperature sensitivity, fps per °F (0 = off) | 0 |
| `chart_max_yd` | How far the chart / dope table / range card go, yd | 600 |
| `zero_yd` | Zero distance, yd | 200 |
| `zero_temp_F` | Temperature when zeroed, °F | 59 |
| `zero_alt_ft` | Altitude when zeroed, ft | 0 |
| `zero_humidity_pct` | Humidity when zeroed, % | 50 |
| `zero_pressure_inHg` | Station pressure when zeroed, inHg. **Empty = from altitude** | (empty) |
| `zero_wind_mph` | Wind when zeroed, mph | 0 |
| `zero_wind_dir_deg` | Direction the zero wind blew **toward**: 0 = 9 o'clock, 90 = 12 (downrange), 180 = 3 o'clock | 90 |
| `zero_use_da` | `yes` = use `zero_da_ft` for air density instead of temp/alt/pressure | no |
| `zero_da_ft` | Density altitude at zero, ft (only if zero_use_da = yes) | 0 |
| `default` | `yes` on one row = loads on first open | yes |
| `notes` | Anything; shown when the setup is loaded. Avoid commas or wrap the text in quotes | Sight height fitted to drops |

Shooting conditions (target range, today's temp/altitude/wind) are **not** in the CSV — they are what you change at the range.

## Bullet library: `bullets.csv`

In **⇄ Compare ammo**, each of the 5 load slots has a **Pick a bullet…** list next to *Copy load from a setup…*.
The bullets in it come from `bullets.csv`, a plain spreadsheet file next to `index.html`. One row = one load.
The list is grouped by caliber, and the caliber of the baseline setup (same caliber name or same bullet diameter) is listed first.
Picking a bullet fills the slot's name, weight, MV, BC, drag model, diameter and length, and the chart and table update right away.

To add or change bullets, edit `bullets.csv` the same way as `setups.csv` (keep the header row), then upload it to GitHub.
The app checks for a fresh `bullets.csv` when online and keeps a copy for offline use; opened straight from a folder (file://) it uses the copy built into the HTML.

- **Import bullets CSV** (in Rifle & Load) loads a bullets CSV on that device only. It replaces the `bullets.csv` list there until the browser data is cleared.
- **Export bullets CSV** downloads the current bullet list in the same format.
- `mv_fps` is the muzzle velocity **without** the suppressor. If the rifle's suppressor is on, the app adds the suppressor MV change itself.

| Column | Meaning | Example |
|---|---|---|
| `caliber` | Caliber name; used to group the list | `6.5 Creedmoor` |
| `name` | Name shown in the list. If it is **just a number**, it is read as a powder charge and the list shows manufacturer + weight + bullet + "· <name> gr charge" | `Barnes 62gr TSX BT` or `41.5` |
| `manufacturer` | Bullet maker | `Barnes` |
| `bullet` | Bullet type (spaces are trimmed) | `LRX BT` |
| `weight_gr` | Bullet weight, grains | `127` |
| `mv_fps` | Muzzle velocity without the suppressor, fps | `2791` |
| `bc` | Ballistic coefficient for the drag model below | `0.412` |
| `drag_model` | `G1` or `G7` | `G1` |
| `diameter_in` | Bullet diameter, inches | `0.264` |
| `length_in` | Bullet length, inches (used for the stability check; may be empty) | `1.402` |
| `notes` | Anything; not used by the app | `Current Sig Cross load` |

## Round 17 changes (Compare ammo, main screen)

- **Spin** replaces "SG" everywhere (compare table, main-screen note). Colors: red under 1.0, yellow 1.0 to 1.49, green 1.5 and up (judged on the 2-decimal value shown).
- **Compare table on a phone** (under 700 px wide) shows one card per load instead of a wide table, so nothing scrolls sideways.
- **Compare reticle magnification** (Mag slider with − / +) is limited to the scope's range (`mag_min` / `mag_max` in setups.csv, or the scope name). SFP scopes (BDC10): the reticle stays the same size, the target and dots grow, and the BDC marks are true only at 10× (labels show the effective MOA = MOA × 10 / mag). FFP scopes (PR2-MIL): reticle and dots scale together.
- **Pick a bullet…** is also in Rifle & Load (same `bullets.csv`, current caliber first). It fills the bullet name, weight, MV, BC, drag model, diameter and length.
- **Default highlighting:** every rifle / load / zero input that differs from the selected setup's default gets an orange box and a "default: X" hint, with an "N changes from default" badge by the profile list. A different bullet gets a red-orange box and the note "Default Bullet not selected". **Reset to defaults** and loading a setup go back to that setup's values (setups.csv, or your saved profile of the same name). Shooting conditions are not part of this.

## v23 changes (downhill angle entry, MIL hold callout)

- The shooting-angle box no longer asks iPhone for the decimal keypad, so the keyboard includes a minus sign.
- Uphill and Downhill buttons set the sign of the angle. At 0°, the chosen direction is remembered and applied to the next positive number typed. A typed minus means downhill.
- The "Up = uphill / Down = downhill" hint was removed.
- The PR2-MIL hold callout is placed so it does not cover reticle numbers, the hold dot, or the laser X. BDC10 drawing is unchanged.

## v22 changes (shooting angle, PR2-MIL reticle)

- **Shooting angle** sits under the line-of-sight distance in Sight — Shooting Now. A vertical ruler slider runs from +60° (uphill) to −60° (downhill), with 0 (Level) in the middle, in 0.5° steps. The angle can also be typed, including decimals, and a **Level** button returns it to 0. The existing distance is the line-of-sight distance.
- When the angle is not 0, the app flies the trajectory along the sloped line of sight and shows **Use X yd for dope**: the level-ground distance, on the dope table and chart (zero conditions), whose elevation correction matches the inclined shot under the shooting conditions. It also shows the hold/dial and clicks, and the horizontal distance (line of sight × cos) as a smaller value. If no level yardage gives that correction, it says so. The hold/dial and the reticle dot use the angle. Wind drift is taken over the full line-of-sight distance. At 0° nothing changes. The angle is a shooting input: it is not saved in rifle profiles, and Reset returns it to 0.
- **PR2-MIL reticle** redrawn from the Leupold FFP PR2-MIL drawing: dashed fine lines, measured ticks, dot rows, Christmas-tree bars, ranging ladders between 3 and 4 mil, and the thick outer posts. The full view of the drawing carries the lower stadia to 44 mil, so the app does too, with even-mil numbers from 12 to 44.
