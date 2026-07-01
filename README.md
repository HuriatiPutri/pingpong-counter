# PingPong Counter 🏓

PingPong Counter adalah aplikasi Progressive Web App (PWA) modern untuk menghitung dan melacak skor pertandingan tenis meja (Ping Pong) layaknya papan skor profesional. Aplikasi ini dilengkapi dengan aturan resmi ITTF (seperti rotasi *serve*, *deuce*, kemenangan set) serta dilengkapi fitur Riwayat dan Leaderboard.

![App Demo](/icons/icon-512x512.png) <!-- Nanti Anda bisa mengganti ini dengan screenshot aplikasi -->

## ✨ Fitur Utama

- **Mode Single (1v1) & Double (2v2)**: Konfigurasi pertandingan fleksibel sesuai kebutuhan Anda.
- **Sistem Perhitungan Otomatis**: Secara otomatis mendeteksi kemenangan Set, sistem poin Deuce (selisih 2 angka), dan kemenangan akhir permainan.
- **Indikator Serve Cerdas**: Menampilkan siapa yang seharusnya memegang *serve* secara presisi. Rotasi disesuaikan dengan aturan ITTF (ganti *serve* setiap kelipatan 2 poin, dan setiap 1 poin saat deuce).
- **Leaderboard (Papan Peringkat)**: Melacak jumlah kemenangan pemain secara kumulatif untuk kedua mode.
- **Riwayat Pertandingan**: Menyimpan data histori setiap game yang selesai dimainkan ke dalam *local database* lengkap dengan skor tiap set, sehingga tidak ada jejak pertandingan yang hilang.
- **Anti-Hilang (Persistensi State)**: Anda bisa merefresh browser atau tidak sengaja menutup tab saat pertandingan berjalan tanpa kehilangan skor saat ini.
- **PWA Ready**: Bisa di-install sebagai aplikasi desktop/mobile asli, memiliki ikon khusus, dan bisa berjalan (load cache) saat *offline*.
- **Desain Premium**: Tampilan gelap (Dark Mode) modern dengan warna aksen *cyan* dan *purple* yang responsif untuk Mobile, Tablet, dan Desktop.

## 🚀 Cara Instalasi & Menjalankan

Aplikasi ini dibangun menggunakan **Next.js 16 (App Router)** dan **TypeScript**.

### Prasyarat:
Pastikan Anda sudah menginstal Node.js (versi 18+ direkomendasikan).

### Menjalankan Server Development:
1. Clone repositori ini atau masuk ke dalam folder proyek:
   ```bash
   cd pingpong-counter
   ```
2. Instal semua dependensi:
   ```bash
   npm install
   # atau
   yarn install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   # atau
   yarn dev
   ```
4. Buka browser dan navigasikan ke `http://localhost:3000`.

### Melakukan Build Production & PWA:
Agar *Service Worker* (untuk fitur PWA) aktif, Anda harus menjalankan server production:
```bash
npm run build
npm run start
```

## 🎮 Cara Penggunaan

1. **Memulai Permainan Baru**: 
   - Di halaman utama (`/`), masukkan konfigurasi game (Mode Single/Double, Jumlah Set/Best of, dan Nama Pemain).
   - Tekan tombol **Mulai Permainan ⚡**.
2. **Menghitung Poin**:
   - Klik tombol skor tim yang besar (atau tombol `+1` di bawahnya) ketika sebuah tim mendapatkan poin.
   - Gunakan tombol **Undo ↩** jika Anda salah pencet dan ingin mundur satu langkah.
   - Perhatikan indikator "**Yang Melakukan Serve**" untuk menentukan giliran pukulan.
3. **Mereset Game**:
   - Jika ada masalah atau ingin mengulang pertandingan dari 0, klik tombol **Reset ↻** di kanan atas (sebelah logo trofi).
4. **Game Over & Riwayat**:
   - Saat semua set selesai, layar peringatan pemenang akan muncul.
   - Hasil akan secara otomatis dikirim ke database **Leaderboard** dan **Riwayat**.
   - Klik ikon **🏆** di pojok kanan atas untuk melihat Papan Peringkat dan Jejak Riwayat Pertandingan sebelumnya.

## 🛠 Teknologi

- **Framework**: Next.js 14+ (App Router) dengan Turbopack
- **Bahasa**: TypeScript
- **Styling**: Vanilla CSS Modules (tanpa dependensi eksternal Tailwind, memastikan kontrol desain kustom secara penuh)
- **State Management**: React `useReducer` dan Context API
- **Storage**: Browser `localStorage` (untuk persistensi game, riwayat, dan leaderboard)

---
*Dibuat untuk para pecinta Ping Pong. Selamat Bertanding!*
