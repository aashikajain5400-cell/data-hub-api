# The Data Hub — RESTful API Server (v2, modular architecture)

Track B Sprint: Node.js + Express + REST Architecture + API Testing

## Why this version is different

The first pass had everything — routes, logic, data, middleware — in one
`server.js`. This version splits it into the layers a real Express app
uses, so each file has one job:

```
data-hub/
├── server.js                 # entry point: wires middleware + routes together
├── vercel.json                # Vercel serverless deployment config
├── .gitignore                 # excludes node_modules, .env, .vercel, etc.
├── middleware/
│   └── requestLogger.js      # Phase 3: logs METHOD + path on every request
├── controllers/
│   ├── blogController.js     # Phase 1 & 2: CRUD handler logic
│   └── authController.js     # Phase 3: mock JWT login handler
├── routes/
│   ├── blogRoutes.js         # maps /api/blogs/* paths to blogController
│   └── authRoutes.js         # maps /api/auth/* paths to authController
├── data/
│   └── blogs.js              # in-memory "database" + accessor functions
├── data-hub.postman_collection.json
└── package.json
```

**Why split it up:**
- `data/blogs.js` owns the array and is the only file allowed to mutate it — controllers never touch `blogs` directly.
- `controllers/` hold the actual request/response logic, decoupled from which URL triggers them.
- `routes/` are just a map of HTTP verb + path → controller function, so it's obvious what the API surface is at a glance.
- `server.js` shrinks down to configuration: it just mounts middleware and route modules — no business logic lives there anymore.

This mirrors how you'd structure a real Express service before it grows
past a single file, and makes it trivial to swap the in-memory array for
a real database later — only `data/blogs.js` would need to change.

## Setup

```bash
npm install
npm start
```

Server boots on **http://localhost:5000**.

## Endpoints

| Method | Route                | Description                          |
|--------|-----------------------|---------------------------------------|
| GET    | `/`                    | Health check + endpoint index        |
| GET    | `/api/blogs`           | List all blogs                       |
| GET    | `/api/blogs/:id`       | Get a single blog                    |
| POST   | `/api/blogs`           | Create a blog (`title`, `content` required; `author` optional) |
| PUT    | `/api/blogs/:id`       | Update a blog (partial updates allowed) |
| DELETE | `/api/blogs/:id`       | Delete a blog                        |
| POST   | `/api/auth/login`      | Returns a mock JWT (`username`, `password` required) |

## QA Testing (Postman / Thunder Client)

1. Import `data-hub.postman_collection.json` into Postman (File → Import).
2. Run requests top to bottom — it exercises the full CRUD lifecycle: seed check → create → read → update → delete → 404 check → login.
3. Watch your terminal running `npm start` — every hit prints a log line from `requestLogger.js`.

## Deploying

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: The Data Hub API"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

`.gitignore` already excludes `node_modules/`, `.env`, `.vercel`, and editor/OS clutter, so your repo stays clean.

### Deploy to Vercel

**Option A — via the Vercel dashboard**
1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo you just pushed.
2. Vercel auto-detects `vercel.json` and builds `server.js` as a serverless function — no extra config needed.
3. Click **Deploy**.

**Option B — via the CLI**
```bash
npm install -g vercel
vercel login
vercel        # deploy a preview
vercel --prod # deploy to production
```

### Important note on the in-memory database

Vercel serverless functions are stateless and spin up fresh per request/region —
the `blogs` array in `data/blogs.js` will **not persist** reliably between requests
in production the way it does when running locally with `npm start`. This is fine
for demoing the API shape and CRUD logic, but for anything real you'd swap
`data/blogs.js` for a real database (Postgres, MongoDB, etc.) before relying on
it in production.

## What's stubbed vs. real

- **Real:** Express routing, layered architecture, in-memory CRUD logic, custom middleware, request validation, status codes.
- **Stubbed (by design for this sprint):** no persistent database, no password hashing, no real JWT signing/verification. Natural next-sprint upgrades: swap `data/blogs.js` for a Postgres/Mongo layer, and swap `authController.js`'s mock token for `jsonwebtoken` + `bcrypt`.
