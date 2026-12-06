# ReactBoost Free

A free, mobile-friendly manual engagement tracker for Facebook posts.

## Included
- Facebook post URL field with basic domain validation
- Reaction category selector (Like, Love, Haha, Wow, Sad, Angry)
- Manual count recording and dashboard totals
- Local browser storage; no account or Facebook password
- Progressive Web App manifest and offline cache
- Capacitor configuration for an Android project

## Run as a website
For a quick local preview, open `index.html` in a browser. For installable PWA/offline support, serve this folder over HTTPS (or localhost), then use the browser's **Add to Home screen / Install app** option.

## Build an Android APK
You need Node.js, Android Studio, and an Android SDK.

1. Open a terminal in this folder.
2. Run `npm install`.
3. Run `npx cap add android` (only once).
4. Run `npx cap sync android`.
5. Run `npx cap open android`.
6. In Android Studio, let Gradle sync, then choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

The generated APK is created by Android Studio in the Android project's build outputs. Signing is required before distributing a production release.

## Important limitations
This app only records numbers that the user manually enters. It does not connect to Facebook, access private account data, generate reactions, automate clicks, exchange reactions, or guarantee engagement. Recorded counts are not independently verified by Facebook.

All tracker entries are stored in this browser/device using localStorage. Clearing browser data may erase them. The app does not request or store Facebook passwords.

## Build an APK from an Android phone (GitHub Actions)

1. Create a GitHub account or sign in at https://github.com.
2. Create a new repository and upload the contents of this project ZIP.
3. Make sure `.github/workflows/build-apk.yml` is included. On GitHub's upload page, hidden folders may need to be included by uploading the ZIP through a computer; alternatively create the workflow file in GitHub's web editor at `.github/workflows/build-apk.yml` using the contents supplied in this project.
4. Open the repository's **Actions** tab.
5. Select **Build ReactBoost Free APK**, then **Run workflow**.
6. When the run finishes successfully, open it and download the **ReactBoost-Free-APK** artifact.
7. Extract the downloaded artifact ZIP, then tap `app-debug.apk` to install it. If Android asks, allow your browser or file manager to install unknown apps for this installation.

The APK produced by this workflow is a debug build for personal testing, not a signed production release.
