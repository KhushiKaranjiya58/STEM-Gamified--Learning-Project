# STEM Project

Frontend: React + Vite + Tailwind + React Router + Phaser + Chart.js + i18next

Backend: Firebase (Auth, Firestore, Storage, Hosting) + Cloud Functions (Node.js)

## Setup

1. Install dependencies

```bash
cd frontend
npm install
```

2. Create environment file

Create `frontend/.env` with either real keys or emulator mode.

- Emulator mode (recommended for local dev):
```bash
VITE_USE_EMULATORS=true
# Optional overrides if you want custom ids/buckets while emulating
VITE_FIREBASE_PROJECT_ID=demo-stem
VITE_FIREBASE_STORAGE_BUCKET=demo-stem.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef
```

- Real project mode:
```bash
VITE_USE_EMULATORS=false
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3. Dev server

```bash
cd frontend
npm run dev
```

## Firebase

CLI installed globally. Replace `your-project-id` in `.firebaserc`.

Initialize emulators/deploy:

```bash
cd functions
npm run serve  # functions + hosting emulators
npm run deploy # deploy functions and hosting
```

### Using the Firebase Emulators

- Start emulators:
```bash
cd functions
npm run serve
```
- With `VITE_USE_EMULATORS=true`, the app connects to:
  - Auth emulator at `http://127.0.0.1:9099`
  - Firestore emulator at `127.0.0.1:8080`
  - Storage emulator at `127.0.0.1:9199`
- Emulator UI: open `http://localhost:4000` to view data.

### Where to see data
- Authentication users:
  - Emulator: Emulator UI > Authentication
  - Real project: Firebase Console > Authentication > Users
- Firestore user profiles (`users/{uid}` docs):
  - Emulator: Emulator UI > Firestore > Collection `users`
  - Real project: Firebase Console > Firestore Database > Data > `users`


