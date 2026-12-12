# NexusApp

NexusApp is a browser-based chat application with a React/Vite frontend and a Python FastAPI backend. It uses SQLite for local data storage and WebSockets for live chat updates.

## Features

- Create an account and sign in with a username or email.
- Optionally configure Google, GitHub, or X OAuth sign-in.
- Create and browse chat rooms, including group and channel-style conversations.
- Send messages and receive live updates.
- Search conversations, archive rooms, and manage profile settings.
- Choose a theme and use chat tools such as emoji, image, and voice-note controls.

## Project structure

```text
NexusApp/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   └── services/
│   ├── templates/ (existing screens and styles)
│   └── package.json
└── chat_app.db
```

## Requirements

- Python 3.10 or newer.
- Node.js 18 or newer and npm.
- A modern web browser.
- The frontend is built with React and Vite.

## Run locally on Windows

Open PowerShell in the project root (the directory containing `backend` and `frontend`).

1. Create and activate a virtual environment:

   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   If PowerShell prevents activation, use the virtual environment's Python directly in the following commands: `.\.venv\Scripts\python.exe`.

2. Install backend dependencies:

   ```powershell
   python -m pip install -r backend\requirements.txt
   ```

3. Start the API from the project root:

   ```powershell
   python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
   ```

   Keep this terminal open while using the app. The API documentation is available at <http://127.0.0.1:8000/docs>.

4. In a second terminal, install frontend dependencies and start Vite:

   ```powershell
   cd frontend
   npm ci
   npm run dev
   ```

   Vite proxies API, OAuth, WebSocket, and health requests to `http://127.0.0.1:8000`. Set `VITE_API_PROXY_TARGET` in `frontend\.env.local` to use a different backend address. For a direct API base URL, set `VITE_API_BASE_URL`.

5. Open the Vite URL (normally <http://localhost:5173>) and create an account or sign in.

The database uses SQLite and is created or updated by the backend at startup. Run the backend from the project root so its default database URL resolves to the project-root `chat_app.db`.

## Optional OAuth setup

OAuth credentials are optional; username-and-password registration and sign-in do not require them.

1. Copy `backend\.env.example` to `backend\.env`.
2. Set the credentials for the provider or providers you want to enable.
3. Register each provider's callback URL with that provider:
   - Google: `http://127.0.0.1:8000/auth/google/callback`
   - GitHub: `http://127.0.0.1:8000/auth/github/callback`
   - X: `http://127.0.0.1:8000/auth/x/callback`
4. Replace `SESSION_SECRET` with a long, random value. Keep `.env` private and do not commit real credentials.

For a deployed HTTPS environment, set `COOKIE_HTTPS_ONLY=true` and update `FRONTEND_ORIGINS` to include the actual frontend origin.

## Render deployment

FastAPI serves `frontend\dist` (including the SPA fallback) when that directory exists. The repository-root `render.yaml` builds the frontend and installs backend requirements before starting FastAPI. The existing repository-root `Procfile` continues to use the same backend command:

```text
cd "Zenith chatt" && uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

## Troubleshooting

- **The sign-in or account-creation page cannot connect:** Make sure the API terminal is still running and the backend is listening on port `8000`.
- **The frontend is served on a different machine or port:** Configure the frontend's `window.NEXUS_API_URL` to point to the API and add the frontend origin to the backend's `FRONTEND_ORIGINS` setting. The previous `window.ZENITH_API_URL` name remains supported for existing deployments.
- **OAuth sign-in is unavailable:** Confirm the corresponding provider credentials and callback URL are set; OAuth providers without credentials are not enabled.
- **The database appears in an unexpected location:** Start Uvicorn from the project root, since the default SQLite URL is relative to the current working directory.
uvicorn backend.main:app --reload