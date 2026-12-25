# LETODEN Smart Clock-In app

This is the installable app for LETODEN Smart Clock-In. It works on Android, iPhone, Windows, Mac and Chromebook. Each school's data stays in that school's own Google Sheet: this app only opens the school's clock-in system and gives it an icon and an install button.

## 1. Put the app on GitHub (one time)

1. Sign in at github.com and click **New repository**.
2. Name it `letoden` (or any name), set it to **Public**, and click **Create repository**.
3. Click **uploading an existing file**, then drag in everything from this folder: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons` folder. Click **Commit changes**.
4. Go to **Settings › Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then click **Save**.
5. Wait one or two minutes. Your app link appears at the top of that page, like `https://YOUR-USERNAME.github.io/letoden/`.

You only do this once. Every school uses the same app link.

## 2. Update each school's Apps Script

The app needs the v2 Apps Script files that allow the clock-in pages to open inside the app. In the school's script project, replace `Code.gs`, `Kiosk.html` and `Admin.html`, then go to **Deploy › Manage deployments › Edit › Version: New version › Deploy**.

## 3. Connect a school

Copy the school's web app URL. It ends with `/exec`.

**Easiest: send a one-tap setup link.** Join your app link and the school's URL like this:

```
https://YOUR-USERNAME.github.io/letoden/?s=PASTE-THE-SCHOOL-URL-HERE
```

Open it once on each school device and that device is connected to the school.

You can also open the app link and paste the school URL on the first screen.

To connect a device to a different school later, open the app link with `?setup` at the end, or tap **Change school link** on the "No internet" screen.

## 4. Install on each device

- **Android (Chrome):** open the link, then tap **Install the app** on the first screen, or ⋮ › **Install app**.
- **Windows / Mac / Chromebook (Chrome or Edge):** click the install icon at the right end of the address bar.
- **iPhone / iPad (Safari):** tap **Share › Add to Home Screen**.

The LETODEN icon then appears with the other apps and opens full screen.

## Good to know

- Clock-ins need internet. With no connection, the app shows a "No internet" screen and reloads when the connection returns.
- Google may show a small "created by a Google Apps Script user" notice at the top. This comes from Google, not LETODEN.
- When you change `index.html`, also change `VERSION` at the top of `sw.js` (for example to `letoden-v2`) so devices pick up the new version.
