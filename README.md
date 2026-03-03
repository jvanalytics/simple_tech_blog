# Tech Gadgets Blog

A simple blog built with Next.js (App Router) focused on tech gadgets. It includes:

- A homepage with spotlight articles.
- Dynamic article detail pages.
- Docker support for easy containerized deployment on Railway.

## Prerequisites

Install the following locally:

- Node.js 20+ (Node.js 22 recommended)
- npm 10+
- Docker (for containerized run/deploy)

## Run Locally

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 3) Build for production (optional local verification)

```bash
npm run build
npm run start
```

The production app also runs on http://localhost:3000.

## Project Structure

Key files:

- `app/page.tsx` - Homepage with spotlight and latest article lists.
- `app/articles/[slug]/page.tsx` - Dynamic article detail route.
- `lib/articles.ts` - Static gadget article data and access helpers.
- `Dockerfile` - Multi-stage production image.
- `.dockerignore` - Build context optimization.

## Docker Usage

### Build image

```bash
docker build -t tech-gadgets-blog .
```

### Run container

```bash
docker run --rm -p 3000:3000 -e PORT=3000 tech-gadgets-blog
```

Open http://localhost:3000.

## Deploy on Railway (Docker)

This project is configured for Railway container deployment using the provided `Dockerfile`.

### Option A: Deploy from GitHub repo

1. Push this project to GitHub.
2. In Railway, create a new project and choose **Deploy from GitHub Repo**.
3. Select this repository.
4. Railway detects the `Dockerfile` and builds the container automatically.
5. After deploy completes, open the generated Railway domain.

### Option B: Deploy via Railway CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

Railway builds and deploys the Dockerized app.

## Environment Variables

No custom environment variables are required for this MVP.

- `PORT` is provided by Railway automatically.
- The app listens on `PORT` in container mode.

## Troubleshooting

- If `npm run dev` fails, verify Node.js version with `node -v`.
- If Docker build fails, ensure Docker Desktop/daemon is running.
- If Railway deploy fails, confirm your repository includes `Dockerfile` at root.
