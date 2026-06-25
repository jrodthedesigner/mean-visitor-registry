# Visitor Registry — MEAN stack

A small full-stack visitor registry: an **Angular** front end served by an **Express + MongoDB**
API on a single origin. Add a visitor with feedback, see the list, edit, and delete — full CRUD
across the **MEAN** stack (MongoDB, Express, Angular, Node).

> Built for the Harvard Extension School *Web Application Development* course. Included in my
> portfolio as a working full-stack example alongside the React/MERN [checklist app](https://github.com/jrodthedesigner/checklist-app).

🔗 **Live demo:** https://mean-visitor-registry.onrender.com
_(Free hosting — the server sleeps when idle, so the first load may take ~30–50s to wake.)_

## Architecture

Unlike a split client/host setup, this is a **monolith**: the Express server builds and serves the
compiled Angular app *and* exposes the API under `/api`, so everything runs on one origin (no CORS,
no proxy).

```
.
├── package.json          # root scripts: install-all, build, start, dev
├── .node-version         # Node 22 (Angular 19 needs Node 20/22)
├── client/               # Angular 19 app (Visitor list + form), HashLocationStrategy
│   └── src/app/components/{visitor-list,visitor-form}
└── server/               # Express API + static host
    ├── app.js            # express app, Mongo connect, /api/reset, SPA catch-all
    ├── bin/www           # server entry (PORT)
    ├── models/Visitor.js # { name, feedback }
    ├── routes/visitorRoutes.js
    ├── services/visitorService.js
    └── seed.js           # default sample visitors (demo reset)
```

API base: `/api/visitors` — `GET` (list), `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`.
Plus `POST /api/reset` (demo reset; see below).

## Run it locally

**Prerequisites:** Node 20 or 22, and a MongoDB connection string.

```bash
# 1. Install client + server deps
npm run install-all

# 2. Configure the server environment
#    Create server/.env from the example
cp server/.env.example server/.env   # then fill in MONGO_URL

# 3a. Dev (Angular dev server + API with reload)
npm run dev
#     Angular: http://localhost:4200  ·  API: http://localhost:3000

# 3b. …or run the production-style build + single server
npm run build && npm start
#     Everything on http://localhost:3000
```

### Environment variables (`server/.env`)
See `server/.env.example`. `MONGO_URL` is required (note: `MONGO_URL`, not `MONGO_URI`).

## Deploy (free tier — single Render service)

Because it's a monolith, you only need **one** service — no Netlify.

1. **MongoDB Atlas:** create a free M0 cluster → add a database user → Network Access `0.0.0.0/0` →
   copy the connection string and add a db name (e.g. `/visitors`) before the `?`.
2. **Render → New → Web Service** → connect this repo:
   - **Language:** `Node` (⚠️ not Docker)
   - **Root Directory:** _(leave blank — repo root)_
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Instance:** Free
3. **Environment variables:**
   - `MONGO_URL` = your Atlas string
   - `DEMO_RESET` = `true`
   - `RESET_INTERVAL_MINUTES` = `60` (optional)
   - `RESET_SECRET` = _(optional; locks the manual reset to you)_
   - (`PORT` is set by Render automatically.)
4. Deploy. Visiting the Render URL loads the Angular app with the sample visitors.

> Node is pinned to 22 via `.node-version` because Angular 19's CLI doesn't support Node 24
> (Render's current default). The free tier also sleeps after ~15 min idle, so the first load
> after a nap takes ~30–50s.

## Public-demo self-reset (anti-abuse)

Since the demo is public and writable, it **re-seeds the default sample visitors** to keep visitor
edits (including anything inappropriate) from persisting:

- **Automatic:** when `DEMO_RESET=true`, the server wipes + re-seeds on startup and every
  `RESET_INTERVAL_MINUTES`.
- **On demand:** a **"Reset demo"** button in the app header (and `POST /api/reset`) restores the
  defaults instantly. Set `RESET_SECRET` to restrict the endpoint to yourself.

## License

Released under the [MIT License](LICENSE). © Joey Rodriguez.
