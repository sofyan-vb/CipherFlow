# CipherFlow 🔐

**CipherFlow** adalah aplikasi web enkripsi pesan berbasis **AES (Advanced Encryption Standard)** yang dirancang dengan antarmuka modern, futuristik, dan responsif. Aplikasi ini menggabungkan keamanan tingkat militer dengan pengalaman pengguna (UX) ala film mata-mata.

Dibangun menggunakan **Next.js 14 (App Router)**, **TypeScript**, dan **Tailwind CSS**.

![CipherFlow Banner](gambar/1.png)


## ✨ Fitur Utama

### 🛡️ Core Security
* **Real-time Encryption:** Teks dienkripsi secara instan saat Anda mengetik.
* **AES-256 Standard:** Menggunakan algoritma standar industri via `crypto-js`.
* **Auto-Rotation Key (Ephemeral):** Mode default menggunakan kunci yang berubah otomatis setiap 60 detik. Pesan bersifat sementara (*self-destruct logic*).
* **Manual Key Mode:** Mode kustom di mana pengguna bisa mengatur kata sandi sendiri untuk pesan yang bersifat persisten.

### 🚀 Advanced UX
* **🚨 Panic Mode (BSOD):** Tekan tombol **`ESC`** kapan saja untuk memalsukan tampilan *Blue Screen of Death* (Windows Error). Berguna untuk menyembunyikan aktivitas dari orang yang mengintip.
* **Immersive Landing Page:** Tampilan awal dengan animasi *reveal* yang halus.
* **Secure Share Link:** Buat tautan URL unik yang berisi pesan terenkripsi. Saat dibuka penerima, aplikasi otomatis masuk ke mode dekripsi.
* **Session History:** Sidebar riwayat untuk melihat 5 aktivitas enkripsi/dekripsi terakhir.
* **Password Strength Meter:** Indikator visual kekuatan password saat menggunakan mode manual.

## 🛠️ Tech Stack

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Cryptography:** [CryptoJS](https://www.npmjs.com/package/crypto-js)
* **Icons:** Inline SVG (No external icon library dependency)

## 📦 Instalasi & Cara Menjalankan

Ikuti langkah ini untuk menjalankan CipherFlow di komputer lokal Anda:

1.  **Clone Repositori**
    ```bash
    git clone [https://github.com/username-anda/cipherflow.git](https://github.com/username-anda/cipherflow.git)
    cd cipherflow
    ```

2.  **Instal Dependensi**
    ```bash
    npm install
    ```

3.  **Jalankan Server Development**
    ```bash
    npm run dev
    ```

4.  **Buka Aplikasi**
    Buka browser dan kunjungi `http://localhost:3000`.

## 📖 Panduan Penggunaan

### 1. Enkripsi Pesan
* **Mode Auto:** Biarkan toggle pada posisi "Auto". Ketik pesan. Salin hasil (Ciphertext) sebelum timer habis.
* **Mode Manual:** Klik toggle ke "Manual". Masukkan password rahasia Anda. Ketik pesan. Salin hasil atau buat Link Share.

### 2. Dekripsi Pesan
* Pilih tab **Decrypt**.
* Jika pesan dibuat dengan **Auto Key**, pastikan Anda mendekripsi dalam sesi waktu yang sama (sebelum kunci berotasi).
* Jika pesan dibuat dengan **Manual Key**, masukkan password yang sesuai, lalu tempel kode acak (Ciphertext) ke kolom input.

### 3. Menggunakan Panic Mode
* Jika ada situasi darurat atau seseorang mengintip layar Anda.
* Tekan tombol **`ESC`** (Escape) pada keyboard.
* Layar akan berubah menjadi tampilan *System Crash*.
* Tekan **`ESC`** lagi untuk kembali ke aplikasi.

## 📂 Struktur Proyek

Proyek ini menggunakan struktur Next.js App Router standar, namun seluruh logika utama dikonsolidasikan untuk kemudahan pengembangan:

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
"# CipherFlow" 
