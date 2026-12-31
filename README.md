# StreamForge — Full-Stack MERN Video Streaming Platform

> **Specialty:** Production-oriented **video ingestion, JWT-secured API, Cloudinary
> delivery, range-based streaming, and infinite-scroll React feed** — the most
> complete deployable application in your account.

## What this repository is

StreamForge is a full-stack MERN (MongoDB, Express, React, Node.js) video platform.
Users register and log in, upload MP4/WebM videos, browse a paginated infinite-scroll
feed, like videos, and watch them through an HTTP Range-capable video player. It
includes Docker Compose orchestration, Dockerfiles for both services, a Render.com
deployment blueprint, and example environment files.

## Specialties & key features

- **Secure auth:** bcryptjs password hashing + signed JWT bearer tokens verified by
  `server/middleware/auth.js` (`protect`); passwords excluded via `.select('-password')`
- **Video upload pipeline:** Multer disk storage with 4 GB limit and MIME filtering
  (MP4/WebM only) → streamed to Cloudinary via `streamifier` in
  `server/utils/cloudinary.js`; gracefully detects when Cloudinary is unconfigured
- **Efficient streaming:** `GET /api/videos/:id/stream` uses `fs.createReadStream`
  with HTTP Range headers so browsers can seek without downloading whole files
- **Infinite scroll & optimistic likes:** Redux Toolkit slices (`authSlice`,
  `videosSlice`), paginated `/videos/feed`, custom `VideoPlayer.jsx` and `VideoCard.jsx`
- **Cloud-native setup:** `server/Dockerfile`, `client/Dockerfile` (multi-stage
  Vite build + nginx SPA fallback), `docker-compose.yml` (Mongo + API + client),
  `render.yaml` for Render.com, `client/vercel.json` for Vercel
- **Observability:** `GET /api/health` returns service status and `NODE_ENV`

## Tech stack

| Layer | Technologies |
| --- | --- |
| Client | React 18, Vite 5, Redux Toolkit, React Router 6, Axios |
| Server | Node.js 20, Express 4, Mongoose 7, JWT, bcryptjs, Multer, Cloudinary, dotenv |
| Data | MongoDB 6 (`User`, `Video`, `Interaction` models with indexes) |
| Infra | Docker / Docker Compose, nginx, Render, Vercel |

## API reference

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create account (bcrypt hash) |
| `POST` | `/api/auth/login` | Public | Issue JWT |
| `POST` | `/api/videos/upload` | Bearer | Upload MP4/WebM (multipart `video`) |
| `GET` | `/api/videos/feed` | Public | Paginated feed (`page`, `limit`) |
| `GET` | `/api/videos/:id` | Public | Metadata for one video |
| `GET` | `/api/videos/:id/stream` | Public | Range-capable byte stream |
| `POST` | `/api/videos/:id/like` | Bearer | Toggle like / interaction |
| `GET` | `/api/health` | Public | Health check |

## Quick start

### Docker Compose (all 3 services)

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env.local
# Edit server/.env: set a strong JWT_SECRET and your Cloudinary keys
export JWT_SECRET="$(openssl rand -hex 32)"
docker compose up --build
```

- Web UI: http://localhost:5173 (nginx on port 80 mapped to 5173)
- API: http://localhost:5000/api · Mongo: localhost:27017

### Local development (no Docker)

```bash
# Terminal 1 — API (MongoDB must be running locally)
cd server && cp .env.example .env && npm install && npm run dev

# Terminal 2 — React client
cd client && cp .env.example .env.local && npm install && npm run dev
```

> **Port note:** `client/src/api/api.js` and `client/.env.example` default to
> `http://localhost:5001/api`, while `server/index.js` defaults to `5000`. Set
> `VITE_API_BASE_URL=http://localhost:5000/api` in `client/.env.local` for local
> development (Docker Compose already passes this build arg).

## Environment variables

**`server/.env`:** `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`,
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `PORT`.

**`client/.env.local`:** `VITE_API_BASE_URL`.

## Code map

```
server/index.js               Express bootstrap, /api/health, upload dir
server/config/db.js           Mongoose connection (local fallback)
server/middleware/auth.js     JWT protect middleware
server/middleware/error.js    Centralized error handler
server/models/{User,Video,Interaction}.js
server/routes/{auth,videos}.js
server/utils/cloudinary.js    Cloudinary config + isConfigured flag
client/src/api/api.js         Axios instance + attachToken helper
client/src/store/             Redux store, authSlice, videosSlice
client/src/pages/             LoginPage, RegisterPage, FeedPage, UploadPage
client/src/components/        VideoCard, VideoPlayer
```

## Security notes

Never commit `.env` files. `docker-compose.yml` requires `JWT_SECRET` from the
environment; generate a unique production secret and rotate it if it was ever
shared. `server/uploads/` is gitignored.

## License

MIT — see [LICENSE](LICENSE).
