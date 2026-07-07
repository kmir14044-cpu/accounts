# Database Setup for Deployment

This version no longer depends only on browser `localStorage`.

## What changed

- Added `server.js` backend.
- Added server database file at `database/tours-pakistan-db.json`.
- Updated `src/data/storage.js` so invoices, vouchers, users, passwords, and tax years save through `/api/db`.
- The app still keeps a browser cache for speed, but the server database is now the main saved copy.

## Run locally

```bash
npm install
npm run build
npm start
```

Then open:

```text
http://localhost:3001
```

Default login:

```text
Username: admin
Password: 12345678
```

## Deploy important note

Use Node hosting with persistent file storage, such as VPS, cPanel Node.js app, Railway/Render with persistent disk, or your own server.

Do not deploy this backend database version as only a static Vite site, because static hosting cannot save server-side data.

If your hosting deletes files on every redeploy, set `DB_FILE` to a persistent path outside the release folder, for example:

```bash
DB_FILE=/home/YOUR_USER/tours-pakistan-db/tours-pakistan-db.json
```

## Production commands

Build command:

```bash
npm install && npm run build
```

Start command:

```bash
npm start
```

Port:

```bash
PORT=3001
```

The backend serves both the React app and API from the same domain.
