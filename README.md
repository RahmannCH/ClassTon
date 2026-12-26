<p align="center">
  <img src="docs/readme/readme-banner.svg" alt="Banner ClassTon, belajar Python langsung di browser" width="100%" />
</p>

<h1 align="center">ClassTon</h1>

<p align="center">
  <strong>Belajar Python langsung di browser, tanpa install.</strong><br>
  <em>Editor dan runner Python asli lewat Pyodide, materi bertahap untuk pelajar, dan data belajar yang tersimpan lokal di perangkat.</em>
</p>

<p align="center">
  <a href="https://classton.vercel.app/"><strong>Buka Live Demo</strong></a> •
  <a href="#fitur-utama">Fitur</a> •
  <a href="#cara-memakai">Cara Memakai</a> •
  <a href="#menjalankan-lokal">Menjalankan Lokal</a> •
  <a href="#status-dan-batasan">Status dan Batasan</a>
</p>

## Tentang

ClassTon adalah aplikasi belajar Python interaktif untuk pelajar. Kode Python dijalankan langsung di browser memakai Pyodide, yaitu Python yang dikompilasi ke WebAssembly, jadi pelajar tidak perlu memasang Python atau menunggu server untuk melihat hasil programnya.

Demo publik berjalan di [classton.vercel.app](https://classton.vercel.app/). Domain itu adalah satu satunya pintu demo resmi ClassTon.

## Visualisasi

![Hero ClassTon dengan editor Python dan output hasil jalan](docs/readme/01-hero-editor-output.svg)

*Hero ClassTon sesudah editor `main.py` dijalankan. Python asli berjalan di browser dan outputnya terlihat.*

![Panel editor main.py dan Output ClassTon](docs/readme/02-editor-output-crop.svg)

*Crop panel editor dan Output sebagai bukti editor dan runner asli.*

![Kartu fitur ClassTon](docs/readme/03-feature-cards.svg)

*Kartu fitur yang disebut beranda. Bab, auto-check, XP, dan dashboard guru pada kartu ini belum terverifikasi ujung ke ujung pada demo publik.*

![Gerbang masuk peran Siswa ClassTon](docs/readme/04-role-student.svg)

*Gerbang pilih peran Siswa dengan kolom nama dan kode kelas masih kosong, hanya placeholder contoh dari situs.*

![Gerbang masuk peran Guru ClassTon](docs/readme/05-role-teacher.svg)

*Varian peran Guru pada gerbang masuk, kolom nama dan nama kelas masih kosong, hanya placeholder contoh dari situs.*

## Fitur Utama

### 1. Editor dan Runner Python di Browser

- Tulis kode pada editor, tekan Jalankan, dan lihat outputnya pada panel yang sama.
- Pyodide versi 0.26.4 dimuat dari CDN jsDelivr saat pertama kali dibutuhkan.
- Program yang membaca `input()` didukung lewat antrean baris input yang disiapkan runner.
- Error Python ditampilkan pada output agar pelajar bisa memperbaikinya.

Bagian ini terbukti berjalan pada demo publik saat scouting 26 Desember 2026.

### 2. Materi Bertahap di Source

- Source `src/content/lessons.ts` memuat data 10 bab, dari print dan variabel, tipe data, percabangan, perulangan, struktur data, fungsi, string dan file, error handling, OOP ringkas, sampai modul dan proyek akhir.
- Setiap bab pada data source punya teori singkat, contoh kode, satu kuis pilihan ganda, dan satu tantangan kode dengan output yang diharapkan.
- Halaman Learn, Playground, Onboarding, dan Guru ada pada source sebagai rute aplikasi.

Alur penuh bab, kuis, tantangan, dan pemberian XP belum terverifikasi ujung ke ujung pada demo publik karena gerbang nama dan peran. README ini menyebutnya sebagai isi source, bukan janji bahwa seluruh alurnya sudah terbukti mulus.

### 3. Profil, XP, dan Progres Lokal

- Model data lokal menyimpan profil siswa atau guru, XP, streak, badge, bab selesai, dan riwayat pengiriman tantangan.
- Seluruh data tersimpan di `localStorage` browser dengan kunci `classton.v1`, tidak dikirim ke server ClassTon.
- Karena lokal, progres tidak otomatis pindah antarperangkat dan bisa hilang bila data browser dibersihkan.

### 4. Mode Guru dan Kelas di Source

- Source memuat halaman Guru serta model data kelas dengan kode kelas.
- Dashboard progres dan leaderboard yang disebut pada beranda belum terverifikasi pada demo publik, jadi jangan mengandalkannya untuk kelas nyata sebelum diuji dengan sesi demo khusus.

## Cara Memakai

1. Buka [classton.vercel.app](https://classton.vercel.app/).
2. Coba editor pada beranda, ubah kode contoh, lalu tekan Jalankan dan baca Output.
3. Pilih peran Siswa atau Guru pada gerbang masuk dan isi nama contoh untuk mencoba.
4. Ikuti materi bertahap, kerjakan kuis dan tantangannya, lalu periksa progres lokalmu.

## Teknologi

| Bagian | Teknologi | Kegunaan |
|---|---|---|
| Antarmuka | React 19 dan React DOM 19 | Halaman dan komponen |
| Bahasa | TypeScript 5 | Tipe data materi, profil, dan kelas |
| Build | Vite 6 | Development server dan build production |
| Styling | Tailwind CSS 4 | Utility styling lewat plugin Vite |
| Runtime Python | Pyodide 0.26.4 dari CDN | Menjalankan Python di browser |
| Penyimpanan | localStorage | Profil, XP, streak, dan progres lokal |
| Deployment | Vercel | Hosting demo publik |

Versi mengikuti rentang pada `package.json` audit 26 Desember 2026.

## Arsitektur

```text
Pelajar membuka ClassTon
  -> React menampilkan beranda, editor, dan halaman belajar
  -> src/lib/pyodide.ts memuat Pyodide dari CDN dan menjalankan kode
  -> src/content/lessons.ts menyediakan data bab, kuis, dan tantangan
  -> src/lib/storage.ts menyimpan profil dan progres ke localStorage
```

Tidak ada backend dan tidak ada database server pada arsitektur yang diaudit.

## Struktur Direktori

```text
ClassTon/
├── src/
│   ├── components/    # Hero 3D dan runner editor
│   ├── content/
│   │   └── lessons.ts # Data 10 bab, kuis, dan tantangan
│   ├── lib/
│   │   ├── pyodide.ts # Pemuatan dan eksekusi Python
│   │   └── storage.ts # Profil, kelas, dan progres lokal
│   ├── pages/         # Landing, Onboarding, Learn, Playground, Guru
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Menjalankan Lokal

### Prasyarat

- Node.js dan npm.
- Koneksi internet saat pertama kali memuat Pyodide dari CDN.

### Instalasi

```bash
git clone https://github.com/RahmannCH/ClassTon.git
cd ClassTon
npm install
npm run dev
```

### Build dan Pemeriksaan Tipe

```bash
npm run typecheck
npm run build
npm run preview
```

Tidak membutuhkan environment variable. Belum ada script test pada `package.json` yang diaudit.

## Status dan Batasan

- Demo publik berjalan di Vercel pada domain classton.vercel.app.
- Editor dan output Python terbukti berjalan pada demo. Alur bab, kuis, tantangan, XP, streak, badge, dan dashboard guru ada pada source dan beranda, tetapi belum terverifikasi penuh pada sesi demo bersih.
- Pyodide membutuhkan internet pada muatan pertama. Sesudah itu perilaku cache bergantung pada browser.
- Data belajar hanya tersimpan lokal. Gunakan nama contoh saat mencoba, dan jangan memasukkan data siswa asli ke demo publik.
- ClassTon adalah proyek belajar dan portfolio, bukan sistem manajemen kelas produksi.

## Lisensi

ClassTon dirilis dengan [Lisensi MIT](LICENSE).

## Penutup

Dibuat oleh [Rahman CH](https://github.com/RahmannCH).
