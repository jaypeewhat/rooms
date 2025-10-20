# ROOMS Download Landing Page

This `download-site` folder contains a standalone static landing page you can host anywhere (GitHub Pages, Netlify, simple Nginx, etc.) to distribute the ROOMS Offline Hotel Management System.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Landing page markup (hero, features, FAQ, checksums) |
| `styles.css` | Stand‑alone responsive styling + dark mode |
| `script.js` | Platform detection, theme toggle, checksum copy, primary download routing |
| `README.md` | This usage guide |

## Insert Your Download Links
Open `script.js` and replace the placeholder values:
```js
const DOWNLOADS = {
  windows: 'https://your.cdn/path/ROOMS-Windows-Offline-PaymentFixed.zip',
  android: 'https://your.cdn/path/ROOMS-Offline-Fixed-latest.apk',
};
```
You can also update the file names in `index.html` data-filename attributes if they differ.

## Adding Checksums
1. Generate SHA-256 for each file (PowerShell examples):
```powershell
Get-FileHash .\ROOMS-Windows-Offline-PaymentFixed.zip -Algorithm SHA256
Get-FileHash .\ROOMS-Offline-Fixed-v1.3.apk -Algorithm SHA256
```
2. Copy the resulting hash strings.
3. Put them into `index.html` replacing `(set after release)` inside the `<td id="winHash">` and `<td id="apkHash">` cells.

## Optional: Automate Checksum Injection
If you frequently update builds, you could write a small script to search/replace those table cell contents. (Ask if you want this added.)

## Dark / Light Theme
User preference stored in `localStorage` key `rooms-dl-theme`. Button toggles emoji 🌙 / ☀️.

## Platform Auto-Select
The primary Download button selects Windows ZIP by default, or Android if userAgent contains `android`.

## Deployment Examples
### GitHub Pages
1. Create a new branch `download-site` or use `gh-pages`.
2. Copy contents of this folder to root of that branch.
3. Push; enable GitHub Pages for that branch.

### Netlify / Vercel
Just drag & drop the folder or set build to "None" and publish directory to `download-site`.

### Simple Nginx
```
location / { root /var/www/rooms-download; try_files $uri /index.html; }
```

## Customizing Branding
- Replace the inline SVG inside `.logo-circle` in `index.html` with your brand mark if desired.
- Adjust primary colors in `:root` CSS variables in `styles.css`.

## Adding Release Notes
Add a new `<section>` after Features with a simple changelog list.

## Security Note
APK and ZIP links are direct; encourage users to verify checksums. If you later sign artifacts (APK or code-sign Windows build), add a signature badge near the Download button.

---
If you provide the actual download URLs now, I can insert them directly for you.
