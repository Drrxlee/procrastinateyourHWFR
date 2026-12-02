# Grade Guard: full setup guide

Plan on about 20 to 30 minutes the first time. You need a Google account, a GitHub account, and a Netlify account (free tiers are fine for all three). Do the steps in order. Step 4 needs the URL from step 5, so you will come back to it once.

## Files in this folder
- `index.html`: the whole app (it runs in your browser).
- `netlify/functions/report.js`: a tiny server function that opens your FACTS report link for the app. Browsers are not allowed to read that link directly.
- `netlify.toml`: tells Netlify where the function lives. No build command is needed.

## 1. Create a Google Cloud project
1. Go to https://console.cloud.google.com and sign in with the Google account that receives the FACTS emails.
2. Click the project picker at the top left, then **New Project**.
3. Name it `Grade Guard`, leave the organization as is, and click **Create**.
4. Make sure `Grade Guard` is selected in the project picker before continuing.

## 2. Turn on the three APIs
1. Open the menu, then **APIs & Services > Library**.
2. Search for **Gmail API**, open it, click **Enable**.
3. Go back to the Library, search **Google Drive API**, click **Enable**.
4. Go back to the Library, search **Google Classroom API**, click **Enable**.

## 3. Set up the consent screen
Google may call this "OAuth consent screen" or "Google Auth Platform". Both are the same thing.
1. Open **APIs & Services > OAuth consent screen** (or **Google Auth Platform**) and click **Get started** if you see it.
2. App name: `Grade Guard`. User support email: your email. Click **Next**.
3. Audience: choose **External**. Click **Next**.
4. Contact email: your email. Accept the policy and click **Create**.
5. Open the **Audience** tab. Leave the status as **Testing**. Under **Test users**, click **Add users** and add your own Gmail address. Add any friends who will use the app (up to 100). Only these people can sign in.
6. Open the **Data Access** tab (or "Scopes" step), click **Add or remove scopes**, and add all five. If they are not in the list, paste them into the manual box:
   - `https://www.googleapis.com/auth/gmail.readonly`
   - `https://www.googleapis.com/auth/drive.appdata`
   - `https://www.googleapis.com/auth/classroom.courses.readonly`
   - `https://www.googleapis.com/auth/classroom.coursework.me.readonly`
   - `https://www.googleapis.com/auth/classroom.student-submissions.me.readonly`
7. Click **Update**, then **Save**.

What people will see: because the app is in Testing mode, Google shows a "Google hasn't verified this app" warning. Click **Advanced**, then **Go to Grade Guard (unsafe)**. That is normal for your own app. Test users also have to sign in again about every 7 days.

## 4. Create the sign-in client ID
1. Open **APIs & Services > Credentials** (or **Google Auth Platform > Clients**).
2. Click **Create credentials > OAuth client ID** (or **Create client**).
3. Application type: **Web application**. Name: `Grade Guard web`.
4. Under **Authorized JavaScript origins**, click **Add URI** and add:
   - `http://localhost:8888` (for testing on your computer)
   - your Netlify address, for example `https://your-site-name.netlify.app` (you get this in step 6; come back and add it, then save)
   Do not add a trailing slash. Leave redirect URIs empty.
5. Click **Create**. Copy the **Client ID** (it ends in `.apps.googleusercontent.com`). You do not need the client secret.
6. Open `index.html` in any text editor. Near the top of the script, replace `PASTE_YOUR_CLIENT_ID.apps.googleusercontent.com` with your Client ID. Keep the quotes. Save.

## 5. Put the code on GitHub
1. Go to https://github.com/new. Name the repository `grade-guard`. Choose **Private**. Click **Create repository**.
2. Click **uploading an existing file**, drag in everything from this folder (`index.html`, `netlify.toml`, `README.md`, and the whole `netlify` folder), and click **Commit changes**.
3. Check that `netlify/functions/report.js` appears in the repository with that exact path.

## 6. Host it on Netlify
GitHub Pages cannot run the report function, so use Netlify to host the site. GitHub stays your code storage.
1. Go to https://app.netlify.com and sign in (using GitHub is easiest).
2. Click **Add new site > Import an existing project > GitHub**, and pick `grade-guard`.
3. Leave the build command empty. Set the publish directory to `.` (a single dot) if it asks. Click **Deploy**.
4. When it finishes, copy your site address (for example `https://your-site-name.netlify.app`). Optionally rename it under **Site configuration > Change site name**.
5. Go back to step 4, add this address as an authorized JavaScript origin, and save. Google can take a few minutes to accept the change.
6. Every time you edit the files on GitHub, Netlify redeploys automatically.

## 7. Use it
1. Open your Netlify address on your phone or computer.
2. Tap **Sign in with Google** and approve the access (see the warning note in step 3).
3. The app finds your newest FACTS grade email, opens its report link, shows your grades, and then loads Google Classroom.
4. Tap **Refresh** any time. Sign-in lasts about an hour, so tap **Sign in** again if you see "Session expired".
5. On iPhone, open the site in Safari, tap Share, then **Add to Home Screen** to get an app icon.

## Optional: test on your computer first
1. Install Node.js from https://nodejs.org.
2. In a terminal, run `npm install -g netlify-cli`.
3. In this folder, run `netlify dev`. Open `http://localhost:8888`.

## Fixes for common problems
- **"Error 400: redirect_uri_mismatch" or "origin_mismatch"**: the address in your browser is not listed in step 4. Add it exactly, with no trailing slash, and wait a few minutes.
- **"Access blocked: app has not completed verification"**: your email is not in the Test users list (step 3, item 5).
- **"No FACTS email found in the last 30 days"**: the app searches for mail from `factsmgt.com`. Make sure the email is in the Gmail account you signed in with, and not in spam.
- **"Could not open the report link"**: the link expires after 2 weeks, or the Netlify function is not deployed. Check that `netlify/functions/report.js` is in the repository. You can also use **Open a saved report** on the sign-in screen and pick a saved copy of the report page.
- **"Google Classroom unavailable"**: your school account may block third-party apps. Grades still work from Gmail. Ask your school admin to allow the app if you want Classroom.
- **Grades look wrong or a class is missing**: use **Open a saved report** with the report file, and tell me which class is off so the parser can be fixed.

## Privacy
Your grades are processed in your browser. The only copy kept is a small history file in a hidden Google Drive folder that only this app can open. The Netlify function only passes along pages from `factsmgt.com` and stores nothing. Only people you add as test users can sign in.

## Weekly routine: the "Send to Grade Guard" bookmarklet
FACTS may refuse to hand the report to the Netlify function (you would see "HTTP 404 Page not found" for every email). Your own browser can still open the link, so the app has a bookmarklet. A bookmarklet is a bookmark that runs a small piece of code instead of opening a page. This one takes the report you are looking at and sends it to Grade Guard.

### One-time setup (Mac)
1. Show your bookmarks bar. Chrome: press Cmd+Shift+B. Safari: View > Show Favorites Bar.
2. Open your Grade Guard site. On the sign-in screen, find the link **Send to Grade Guard**.
3. Drag that link onto your bookmarks bar.
4. If dragging does not work (common in Safari): create any bookmark, then edit it and replace its address with the code from the link. In Chrome, right-click the link and choose Copy link address, then paste it into the bookmark's URL box.

### Every week
1. Open the FACTS email and click the report link, so the report opens in your browser.
2. Click **Send to Grade Guard** in your bookmarks bar.
3. Grade Guard opens in a new tab with your grades loaded.
4. Tap **Sign in for Classroom** if you want Classroom to-dos and your saved history.

If the bookmark does nothing, the FACTS page may be blocking bookmarklets. Use the backup below.

### Backup: save and upload
1. Open the report in your browser and press Cmd+S. Save it as "Web Page, HTML Only" if asked.
2. In Grade Guard, tap **Upload a saved report** (it also appears on the sign-in screen) and pick the file.

### Bookmarklet problems
- **A blank new tab or nothing loads:** the site address changed. Open Grade Guard again and drag a fresh copy of the link.
- **A popup was blocked:** allow popups for the FACTS site, then click the bookmark again.
- **"That file does not look like a FACTS grade report":** you clicked it on the wrong page. Open the actual report (the page with your classes and Term Grade lines) first.
