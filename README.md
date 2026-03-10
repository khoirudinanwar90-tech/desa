
# Desa Insight - Website Profil Desa

A modern, responsive village profile website built with Next.js, Tailwind CSS, and Firebase.

## Features
- Public village profile with Vision/Mission, News, and Announcements.
- Admin dashboard with CRUD for News & Announcements.
- Secure login for administrators.
- AI-powered content drafting tool.
- Contact form submissions directly to Firestore.
- Population statistics visualization.
- Gallery documentation.

## Tech Stack
- **Frontend**: Next.js (App Router), Tailwind CSS, Shadcn UI
- **Backend**: Firebase (Auth, Firestore, Storage)
- **AI**: Google Gemini (via Genkit)

## Panduan Upload ke GitHub

Gunakan perintah berikut di terminal Anda untuk mengunggah proyek ini ke repositori GitHub baru:

1. **Inisialisasi Git Lokal:**
   ```bash
   git init
   ```

2. **Tambahkan File ke Staging:**
   ```bash
   git add .
   ```

3. **Commit Perubahan Pertama:**
   ```bash
   git commit -m "Initial commit: Website Desa Insight Lengkap"
   ```

4. **Hubungkan ke GitHub:**
   *(Ganti URL di bawah dengan URL repositori yang Anda buat di GitHub)*
   ```bash
   git remote add origin https://github.com/USERNAME/NAMA_REPO.git
   git branch -M main
   ```

5. **Push ke GitHub:**
   ```bash
   git push -u origin main
   ```

## Setup & Deployment ke Firebase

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

### 3. Deploy to Firebase App Hosting
Proyek ini dioptimalkan untuk Firebase App Hosting.

1. Install Firebase CLI: `npm install -g firebase-tools`.
2. Login: `firebase login`.
3. Inisialisasi: `firebase apphosting:backends:create`.
4. Hubungkan dengan akun GitHub Anda dan pilih repositori yang tadi di-upload.
5. Firebase akan otomatis melakukan build dan deploy setiap kali Anda melakukan push ke branch main.

## Admin Access
Akses portal admin di `/admin/login`. Akun default harus dibuat secara manual melalui Firebase Authentication console untuk keamanan pertama kali.
