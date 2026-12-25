# Node Docker Practice

A small Express to-do app for practising Docker.

## Requirements
- Node.js 20 or newer
- Docker

## Project structure
    .
    ├── package.json
    ├── package-lock.json
    ├── README.md
    ├── src/
    │   └── server.js
    └── public/
        ├── index.html      add tasks
        ├── script.js
        ├── style.css
        ├── todos.html      view all tasks
        ├── todos.css
        ├── health.html     live health status
        └── health.css

## Run locally
    npm ci
    npm start          # http://localhost:3000
    npm run dev        # restarts when server code changes

## Pages
- `/` add tasks
- `/todos.html` all tasks and their status
- `/health.html` health status, refreshed every 5 seconds

## API
| Method | Path | Description |
|---|---|---|
| GET | `/health` | Returns `{"status":"ok","uptime":<seconds>}` |
| GET | `/todos` | Lists all tasks |
| POST | `/todos` | Adds a task. Body: `{"title": "..."}`. Returns 201, or 400 if the title is missing or empty |

## Environment variables
| Name | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the server listens on |
| `APP_MESSAGE` | `Hello from Node.js!` | Message for the `GET /` JSON route (see Known limitations) |

## Your task: write a Dockerfile
1. Start from a small official Node image.
2. Set a working directory.
3. Copy the package files first, then install production dependencies.
4. Copy the source code (`src/` and `public/`).
5. Run as a non-root user.
6. Document the port and set the start command.
7. Add a `.dockerignore`.

## Check your work
    docker build -t node-practice .
    docker run --rm -p 3000:3000 node-practice
    curl http://localhost:3000/health

## Known limitations
- `public/index.html` is served at `/`, so the `APP_MESSAGE` route is never reached.
- Tasks are kept in memory and are lost when the app restarts.
- Tasks cannot be edited, completed or deleted.
- Titles made only of spaces, and non-text titles such as numbers, are accepted.