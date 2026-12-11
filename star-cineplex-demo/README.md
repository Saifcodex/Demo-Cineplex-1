# Star Cineplex Demo Site (for Extension Testing)

This lightweight site mirrors Star Cineplex's `/inventory/api/shows`, `/inventory/api/movies`, `/inventory/api/venues`, `/inventory/api/halls`, and `/inventory/api/availability/{showId}` endpoints so you can test the **Coming Soon -> On Sale** alert flow end to end.

## 1. Deploy on GitHub Pages (Static)
1. Create a GitHub repository and upload all files from this folder (keeping the `inventory/api/...` structure).
2. Enable **Settings -> Pages -> Deploy from a branch (main / root)**.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.
4. To shift a movie from Coming Soon to Running on GitHub Pages, click **Shift to Running** in the UI, download the updated `shows` & `movies` files from the export box, and commit them to `inventory/api/` on GitHub.

## 2. Optional: Instant Local Testing (`node server.js`)
If you want 1-click instant shifting without waiting for GitHub Pages to rebuild:
```bash
node server.js
```
Open `http://localhost:3000` — clicking **Add to Coming Soon** or **Shift to Running** writes directly to disk and your extension detects it within 10 seconds.

## 3. Connect Your Chrome Extension
1. In your extension's `manifest.json`, add `"https://*.github.io/*"` and `"http://localhost/*"` to `host_permissions`, then reload the extension on `chrome://extensions`.
2. Open Extension **Settings -> Advanced**:
   - **Show list URL(s):** `https://<your-username>.github.io/<repo-name>/inventory/api/shows` (or `http://localhost:3000/inventory/api/shows`)
   - **Seat availability URL:** `https://<your-username>.github.io/<repo-name>/inventory/api/availability/{showId}` (or `http://localhost:3000/inventory/api/availability/{showId}`)
3. Set **Rules -> Title keyword** to `doomsday` (matching the preloaded Coming Soon movie `Avengers: Doomsday`, or your new demo movie's keyword).
4. Shift `Avengers: Doomsday` to **Running (On Sale)** — your extension will fire the Telegram alert, browser notification, and alarm!
