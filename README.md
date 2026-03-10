# Desa Insight - Website Profil Desa

A modern, responsive village profile website built with Next.js, Tailwind CSS, and Firebase.

## Fitur Utama
- **Profil Desa**: Visi, Misi, dan Sejarah.
- **Berita & Pengumuman**: Update informasi terkini dari pemerintah desa.
- **Data Penduduk**: Visualisasi statistik kependudukan yang transparan.
- **Galeri Foto**: Dokumentasi kegiatan dan pembangunan desa.
- **Admin Dashboard**: Kelola konten secara dinamis (CRUD).
- **AI Assistant**: Bantu draf pengumuman dan ringkasan berita dengan AI.

## Cara Menghubungkan ke GitHub

Ikuti langkah-langkah berikut di terminal komputer Anda untuk mengunggah proyek ke repositori `web_desa`:

1. **Inisialisasi Git dan Commit Pertama:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Website Desa Insight Lengkap"
   ```

2. **Hubungkan ke Repositori GitHub Anda:**
   ```bash
   git branch -M main
   git remote add origin https://github.com/khoirudinanwar90-tech/web_desa.git
   ```

3. **Push ke GitHub:**
   ```bash
   git push -u origin main
   ```

## Konfigurasi Firebase

### 1. Environment Variables
Buat file `.env.local` di root folder dan isi dengan konfigurasi dari Firebase Console:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 2. Deploy ke Firebase App Hosting
1. Hubungkan repositori GitHub Anda di [Firebase Console](https://console.firebase.google.com/).
2. Aktifkan **App Hosting**.
3. Pilih repositori `web_desa`.
4. Firebase akan otomatis melakukan build dan deploy setiap kali Anda melakukan `git push`.

## Akses Admin
Akses portal admin di `/admin/login`. Pastikan Anda sudah mendaftarkan akun di Firebase Authentication.
