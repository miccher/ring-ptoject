# RingMatch — Setup Guide

## 1. Install dependencies

```bash
npm install
```

## 2. Create a Firebase project

1. Go to https://console.firebase.google.com and create a new project.
2. Add a **Web App** to the project (click the `</>` icon).
3. Copy the config object shown — you'll need it in step 3.
4. Enable **Firestore Database** (start in **test mode** for now).
5. Enable **Firebase Storage** (start in **test mode** for now).

## 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in the values from your Firebase config:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 4. Deploy Firebase security rules (optional but recommended)

Install the Firebase CLI once:

```bash
npm install -g firebase-tools
firebase login
firebase init   # choose Firestore + Storage, select your project
```

Then deploy the rules:

```bash
firebase deploy --only firestore:rules,storage
```

The rules in `firestore.rules` and `storage.rules` allow read/write per
document ID only — no collection listing.

## 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000

## 6. Pages

| Route     | Who uses it            |
|-----------|------------------------|
| `/`       | Landing page           |
| `/create` | Woman saves preferences |
| `/find`   | Man looks up her ID    |

## 7. Deploy to production

The easiest option is Vercel:

```bash
npx vercel
```

Add your `NEXT_PUBLIC_FIREBASE_*` environment variables in the Vercel dashboard
under **Project → Settings → Environment Variables**.
