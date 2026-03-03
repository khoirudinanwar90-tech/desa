
# Desa Insight - Website Profil Desa

A modern, responsive village profile website built with Next.js, Tailwind CSS, and Firebase.

## Features
- Public village profile with Vision/Mission, News, and Announcements.
- Admin dashboard with CRUD for News & Announcements.
- Secure login for administrators.
- AI-powered content drafting tool.
- Contact form submissions directly to Firestore.

## Tech Stack
- **Frontend**: Next.js (App Router), Tailwind CSS, Shadcn UI
- **Backend**: Firebase (Auth, Firestore, Storage)
- **AI**: Google Gemini (via Genkit)

## Setup & Deployment Instructions

### 1. Firebase Project Setup
1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Email/Password).
3. Enable **Cloud Firestore**.
4. Enable **Cloud Storage**.
5. Add a Web App to your project and copy the config.

### 2. Environment Variables
Create a `.env.local` file with the following keys:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Deploy to Firebase Hosting (App Hosting)
This project uses Firebase App Hosting for Next.js applications.

1. Install Firebase CLI: `npm install -g firebase-tools`.
2. Login: `firebase login`.
3. Initialize App Hosting: `firebase apphosting:backends:create`.
4. Follow the prompts to connect your GitHub repository.
5. Firebase will automatically detect the Next.js app and deploy it using the provided `apphosting.yaml`.

### 4. Database Seeding
You can add initial data via the Admin Dashboard after logging in.

## Admin Access
Access the admin portal at `/admin/login`. Default account must be created manually in the Firebase Authentication console.
