# Portfolio

React + TypeScript + Vite front end, with a small Node/Express server for the admin space.

## Run

```bash
cp .env.example .env        # then set ADMIN_PASSWORD (8+ characters)
npm install
npm run server              # API + admin on http://localhost:3001
npm run dev                 # site on http://localhost:5173 (proxies /api to the server)
```

- Admin: open `/admin`, log in, edit any section, click **Save**. Changes are stored in `server/data/content.json` and uploaded files in `server/uploads/` (both git-ignored).
- The first start copies `src/data/content.json` (the default content) to `server/data/content.json`.
- Production: `npm start` builds the site and serves it, the API and `/admin` from one server.
- Without the server, the site still works and shows the default content from `src/data/content.json`.
