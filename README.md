# MindSpace

A stigma-free digital mental-health companion for college students: AI wellbeing chat, PHQ-9 / GAD-7
self-screening, counsellor appointment booking, a moderated peer forum, a resource hub, wellness streaks
and an SOS button.

| Folder | Stack |
|---|---|
| `frontend/` | React + TypeScript + Vite + Tailwind + Framer Motion |
| `backend/` | Node.js + Express + MongoDB (Mongoose) |

## Run locally

```powershell
# Backend (needs MongoDB, local or Atlas)
cd backend
copy .env.example .env      # set MONGO_URI, JWT_SECRET, ENCRYPTION_KEY, ADMIN_EMAIL/ADMIN_PASSWORD
npm install
npm start                   # http://localhost:8000  (health: /api/health)

# Frontend
cd ..\frontend
npm install
npm run dev                 # http://localhost:5173
```

Notes:
- Admins can't self-register. The account in `ADMIN_EMAIL` / `ADMIN_PASSWORD` is created on startup, and admins can promote other users.
- Without SMTP settings, OTP codes are printed in the backend console during development.
- Forum moderation flags crisis or abusive posts for moderators. The chatbot adds crisis helplines (112, Tele-MANAS 14416) when needed.

## Deploy (Render + MongoDB Atlas)

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. Render → **New → Blueprint** → select this repo. [render.yaml](render.yaml) creates the API (`mindspace-api`) and the static frontend (`mindspace`).
3. Fill in `MONGO_URI`, `GEMINI_API_KEY`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` (Cloudinary is optional, for uploads).

If you are in crisis in India, call **112** or the **Tele-MANAS** helpline **14416**.
