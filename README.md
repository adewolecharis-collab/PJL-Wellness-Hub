# PJL Wellness Hub

PJL Wellness Hub is a compact Android WebView app that delivers a personalized wellness quiz experience. Users answer 7 questions about age, goals, routine, concerns, supplement use, product preference, and who they're shopping for. The app then displays tailored wellness tips, product recommendations, and contact details.

## What this app does
- Presents a 7-question wellness quiz.
- Analyzes responses to generate wellness tips.
- Recommends relevant products like SuperLife STC30, SuperLife Colon Care, SuperLife Energy Plus, and more.
- Saves quiz responses locally using `localStorage`.
- Includes a `Share My Results` feature that copies recommendations to the clipboard.
- Loads entirely from local files in a WebView, so it works offline after installation.

## Run the web app locally
Open `PJLWellnessHub/www/index.html` in a browser or a local HTML preview tool.

## Build the APK
1. Install Android SDK and Java JDK.
2. In `PJLWellnessHub/android`, run:
   ```powershell
   .\gradlew.bat assembleRelease
   ```
3. Sign and align the APK if needed.

## APK location
- Final signed APK: `PJLWellnessHub/pjlwellnesshub.apk`

## Notes
- The app is packaged with local HTML, CSS, and JavaScript files in `android/app/src/main/assets/www`.
- The WebView loads `file:///android_asset/www/index.html`.
- Android app package name: `com.pjlwellnesshub.app`.
- App name: `PJL Wellness Hub`.
