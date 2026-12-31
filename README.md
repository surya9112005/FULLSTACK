# StreamForge

A full-stack MERN video platform: authenticated users can upload videos (MP4/WebM),
browse an infinite-scroll feed, like videos, and stream them with HTTP range requests.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, Vite, Redux Toolkit, React Router, Axios |
| Backend | Node.js, Express, Mongoose (MongoDB), JWT, bcryptjs, Multer, Cloudinary |
| DevOps | Docker / Docker Compose, Render (`render.yaml`) |

## Features

- User registration & login with bcrypt password hashing and JWT bearer tokens
- Video upload with file-type and size validation, streamed to Cloudinary
- Paginated / infinite-scroll video feed with optimistic likes
- Chunked video streaming using `fs.createReadStream` + HTTP Range headers
- Health check endpoint (`GET /api/health`)

## API overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create an account |
| `POST` | `/api/auth/login` | Public | Get a JWT token |
| `POST` | `/api/videos/upload` | Bearer | Upload a video |
| `GET` | `/api/videos/feed` | Public | Paginated video feed |
| `GET` | `/api/videos/:id` | Public | Video metadata |
| `GET` | `/api/videos/:id/stream` | Public | Stream video bytes |
| `POST` | `/api/videos/:id/like` | Bearer | Toggle a like |
| `GET` | `/api/health` | Public | Service health |

## Quick start

### With Docker Compose

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env.local
# Edit server/.env and set a strong JWT_SECRET plus your Cloudinary credentials
export JWT_SECRET="$(openssl rand -hex 32)"
docker compose up --build
```

Frontend: http://localhost:5173 · API: http://localhost:5000/api

### Local development

```bash
# Backend (requires MongoDB on localhost:27017)
cd server && cp .env.example .env && npm install && npm run dev

# Frontend (new terminal)
cd client && npm install && npm run dev
```

## Environment variables

**Server** (`server/.env`): `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`,
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `PORT`.

**Client** (`client/.env.local`): `VITE_API_BASE_URL` (defaults to `http://localhost:5001/api`;
set to `http://localhost:5000/api` to match the server's default port).

## Project structure

```
server/   Express API, Mongoose models, auth middleware, Cloudinary helper, Dockerfile
client/   React SPA, Redux store/slices, components, pages, Dockerfile, nginx.conf
docker-compose.yml   Mongo + API + web client
render.yaml          Render.com deployment blueprint
```

## Security notes

Never commit `.env` files or real secrets. `docker-compose.yml` reads `JWT_SECRET`
from the environment; generate a unique production value and rotate it if it was
ever shared.

## License

MIT — see [LICENSE](LICENSE).
