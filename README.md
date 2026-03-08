# Buat CV Gratis

Aplikasi web pembuat CV modern, ATS-friendly, dan 100% gratis. Dibangun menggunakan Next.js, React, dan Tailwind CSS.

## Fitur Utama

- **ATS-Friendly**: Format CV yang telah dioptimalkan agar mudah dibaca oleh sistem ATS (Applicant Tracking System).
- **Ekspor Dokumen**: Unduh CV Anda dengan mudah dalam format PDF atau Word (DOCX).
- **Live Preview**: Lihat perubahan profil, pengalaman, dan skill di CV Anda secara langsung (real-time).
- **Audit Otomatis**: Dilengkapi dengan sistem peringatan otomatis (ATS Warnings & Keyword Audit) untuk memastikan kualitas CV standar profesional.

## Teknologi yang Digunakan

- [Next.js 15+](https://nextjs.org/) (App Router)
- [React 19](https://reactjs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Puppeteer](https://pptr.dev/) (untuk pembuatan file PDF)
- [Docx](https://docx.js.org/) (untuk pembuatan file Word/DOCX)
- [File Saver](https://github.com/eligrey/FileSaver.js)

## Memulai Pengembangan (Development)

Untuk menjalankan proyek ini di lingkungan lokal (development server):

1. Pastikan Anda sudah menginstal dependensi:
   ```bash
   npm install
   ```

2. Jalankan server lokal:
   ```bash
   npm run dev
   ```

3. Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

## Cara Menggunakan

1. Isi form yang berisi data diri, ringkasan profil, pengalaman kerja, pendidikan, serta keterampilan (skills).
2. Perhatikan panduan dan indikator ATS yang muncul untuk memastikan penggunaan kata kunci (keywords) yang tepat.
3. Setelah selesai, klik tombol ekspor (Download PDF atau Download Word) untuk menyimpan CV Anda.

## Kontribusi

Beri tahu jika ada masukan atau masalah yang ditemukan. Silakan buka _Issue_ atau lakukan _Pull Request_.
