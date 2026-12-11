SQL Quest - Free Deployment Package
===================================
1. Unzip this folder and open `sql-quest` in VS Code.
2. `index.html` is the complete SQL Quest app.
3. `google-apps-script/Code.gs` is the free Google Sheets backend script (admin email: Shaikwajid3625@gmail.com).
4. Deploy `Code.gs` in Google Sheets (Extensions -> Apps Script -> Deploy -> Web app -> Anyone), copy the `/exec` URL, and paste it into `getScriptUrl()` in `index.html` (or in the Admin Log panel).
5. Drag and drop the `sql-quest` folder onto https://app.netlify.com/drop (or push to GitHub Pages) to go live for free!
