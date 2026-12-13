# ClassTon

Aplikasi belajar Python interaktif untuk pelajar SMP. Kode Python asli berjalan langsung di browser lewat Pyodide (WebAssembly) — tanpa install, tanpa server.

## Fitur

- **10 bab kurikulum**: print & variabel, tipe data, if/else, perulangan, list/dict/set, fungsi, string & file, try/except, OOP, modul & proyek akhir.
- **Editor + runner**: tulis kode, tekan Jalankan, lihat output langsung.
- **Kuis & tantangan auto-check**: output kode dicek otomatis, dapat XP saat benar.
- **Gamifikasi**: XP, level, badge, streak harian.
- **Mode guru/kelas**: dashboard progres siswa, kode kelas, leaderboard lokal.
- **Data lokal**: tersimpan di `localStorage`, dengan export/import JSON untuk berbagi antar-perangkat.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Stack

Vite · React · TypeScript · Tailwind CSS · Pyodide

## Deploy

Vercel: framework preset Vite, build command `npm run build`, output directory `dist`.

## Catatan

Butuh koneksi internet saat pertama kali memuat Pyodide dari CDN. Data tidak dikirim ke server mana pun.
