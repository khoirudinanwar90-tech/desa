# Desa Insight - Website Profil Desa

A modern, responsive village profile website built with Next.js, Tailwind CSS, and Firebase.

## Cara Mengunggah ke GitHub

Buka terminal di komputer Anda (Command Prompt, PowerShell, atau Terminal di VS Code), masuk ke folder proyek ini, dan jalankan perintah berikut secara berurutan:

1. **Inisialisasi Git:**
   ```bash
   git init
   ```

2. **Tambahkan semua file ke staging area:**
   ```bash
   git add .
   ```

3. **Lakukan Commit pertama Anda:**
   ```bash
   git commit -m "Initial commit: Website Desa Insight Lengkap"
   ```

4. **Atur branch utama ke 'main':**
   ```bash
   git branch -M main
   ```

5. **Hubungkan ke repositori GitHub Anda:**
   ```bash
   git remote add origin https://github.com/khoirudinanwar90-tech/web_desa.git
   ```

6. **Push kode ke GitHub:**
   ```bash
   git push -u origin main
   ```

## Konfigurasi Firebase

### 1. Environment Variables
Buat file `.env` di root folder dan isi dengan konfigurasi dari Firebase Console (jangan diunggah ke GitHub):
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

## Fitur Utama
- **Profil Desa**: Visi, Misi, dan Sejarah.
- **Berita & Pengumuman**: Update informasi terkini dari pemerintah desa.
- **Data Penduduk**: Visualisasi statistik kependudukan yang transparan.
- **Galeri Foto**: Dokumentasi kegiatan dan pembangunan desa.
- **Admin Dashboard**: Kelola konten secara dinamis (CRUD).
- **AI Assistant**: Bantu draf pengumuman dan ringkasan berita dengan AI.
