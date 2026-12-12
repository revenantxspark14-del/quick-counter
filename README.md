# eFootball Stats Tracker (offline Android APK)

1. Push this folder to a GitHub repo (branch `main`), keeping `.github/workflows/build.yml`.
2. Open the repo's **Actions** tab -> **Build APK** (runs on every push, or press *Run workflow*).
3. When it finishes, download the **eFootball-Stats-APK** artifact, unzip it and install `app-debug.apk`
   (allow "install unknown apps" on your phone).

The web app lives in `www/`. All files are bundled inside the APK; nothing is loaded from the internet.
