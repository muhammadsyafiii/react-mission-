# React Mission (Login, Register, Homepage)

Proyek latihan ReactJS sesuai brief: slicing UI, reusable components (props), dan desain responsif.

## Teknologi
- React 18 + Vite
- React Router v6
- TailwindCSS
- react-responsive (deteksi breakpoint)

## Struktur
```
src/
 ┣ components/ (Button, InputField, Card, dsb.)
 ┣ pages/ (Home, Login, Register)
 ┣ App.jsx (routing + navbar)
 ┗ main.jsx (entry)
```

## Menjalankan
1. Instal dependency:
   ```bash
   npm install
   ```
2. Jalankan dev server:
   ```bash
   npm run dev
   ```
3. Build production:
   ```bash
   npm run build && npm run preview
   ```

## Catatan
- Autentikasi masih dummy (validasi sederhana).
- Gaya visual mengikuti prinsip yang mudah di-*slice* dan *responsive*; sesuaikan dengan mockup Figma Anda bila diperlukan.
- Komponen dibuat *reusable* dan menerima *props* untuk data/pengaturan.
