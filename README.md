# StreamForge

A MERN media ingestion and delivery platform optimized for high-concurrency, buffered streaming, JWT-secured routes, and infinite scroll video discovery.

## Architecture

- Backend: Node.js, Express, MongoDB, Cloudinary upload streaming, JWT authentication, chunked video streaming with `fs.createReadStream`
- Frontend: React, Redux Toolkit, Vite, infinite scroll, optimistic likes, custom HTML5 video player
- Deployment: Docker Compose with separate `server` and `client` services

## Getting Started

1. Copy environment variables into `server/.env` and `client/.env.local`.
2. Start MongoDB or point to a hosted MongoDB cluster.
3. From the root folder:
   - `docker compose up --build`

### Local development without Docker

- `cd server && npm install && npm run dev`
- `cd client && npm install && npm run dev`

## Folder structure

- `server/` – Express API, MongoDB models, authentication, upload + streaming
- `client/` – React SPA, Redux Toolkit, authenticated feed, video player

## Env vars

Server requires:
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Client requires:
- `VITE_API_BASE_URL`
