# Plesir — aturan kerja

Website satu halaman untuk Plesir, zine wisata dan budaya lokal di Solo.

## Stack
- React + Vite (JavaScript, .jsx)
- Tailwind CSS v4 lewat `@tailwindcss/vite`; token warna dan font di `@theme` pada `src/index.css`
- Animasi: paket `motion` (`import { motion } from "motion/react"`) dan CSS keyframes
- Tanpa UI library; satu-satunya backend adalah Google Apps Script untuk form

## Wajib dibaca
@docs/design.md
@docs/interaksi.md

## Cara bekerja
1. Prototype di `prototype/` adalah acuan utama. `d0–d3` = desktop (atas ke bawah), `m0–m3` = mobile. Gerak mengikuti `prototype/rekaman-animasi.mp4`.
2. Jangan mengubah teks, warna, urutan, atau menambah section dan dekorasi.
3. Aset asli ada di `src/assets/`. Jangan menggambar ulang logo, bunga, bintang, atau bingkai dengan CSS/SVG buatan sendiri. Jika aset belum ada, pakai kotak placeholder bernama dan laporkan.
4. Kerjakan satu section per tugas, satu komponen per file di `src/components/`.
5. Selesai satu section: buka di browser pada lebar 1440px dan 412px, bandingkan dengan screenshot, perbaiki selisihnya, lalu berhenti dan tunggu persetujuan.
6. Kerjakan layout statis dulu, animasi setelahnya.
