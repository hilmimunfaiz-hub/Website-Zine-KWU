# Animasi dan mekanisme (sesuai rekaman prototype)

Acuan: `prototype/rekaman-animasi.mp4`. Durasi di bawah adalah perkiraan dari rekaman.

## 1. Kartu What Is
Tiga kartu berurutan, berulang: **What Is plĕsir -> Inside the plĕsir -> Travel Companion -> What Is plĕsir**.
- Pemicu: klik tombol biru `>>` di header.
- Kartu baru langsung muncul miring sekitar 5 derajat searah jarum jam, lalu lurus dalam ±0,25 s (ease-out). Header, isi, dan tombol bergerak sebagai satu kesatuan.
- Tumpukan kertas di belakang dan bintang tetap diam.
- Isi kartu: lihat `prototype/kartu1-what-is.png`, `kartu2-inside.png`, `kartu3-travel.png`. Salin teks dan posisinya persis.

## 2. Ganti Template
- Urutan, berulang: Pura Mangkunegaran -> Kelenteng Tien Kok Sie -> Pasar Gede Hardjonagoro -> Kampung Sudiro Prajan.
- Geser horizontal ke kiri, ±0,3 s: template lama keluar ke kiri, yang baru masuk dari kanan, terpotong oleh bingkai (`overflow: hidden`).
- Slot foto: Pura 3 (oval + 2 kotak), Kelenteng 2, Pasar Gede 6 (oval + 5), Sudiro 2. Lihat `prototype/template-1sampai4.png`.

## 3. Kind Of People
- Deretan horizontal yang digeser pengguna (drag / swipe), tanpa geser otomatis.
- Kartu terpotong di tepi kanan sebagai tanda masih ada lanjutannya.

## 4. Pita plĕsir
Diam. Pita atas kuning dengan teks biru; pita bawah oranye dengan teks pink.

## 5. Menu header
Website satu halaman. Klik teks menu -> smooth scroll ke section-nya (beri `id` dan `scroll-margin-top`).

| Menu | Section |
|---|---|
| Logo, Home | Hero |
| Kind of People | Kind Of People |
| About | What Is plĕsir |
| Collection | Zine |
| Template | Make It Yours |
| Contact Us | Contact Us |

Link Explore dan Discover di footer mengikuti tabel yang sama. Di HP, menu dibuka dari hamburger dan tertutup setelah dipilih.

## 6. Chat on WhatsApp
Buka di tab baru: `https://wa.me/${VITE_WA_NUMBER}?text=${encodeURIComponent(pesan)}`

`pesan` (salin persis):

> Halo, aku mau redeem buku kenangan zine dari Plesir! Aku sudah memiliki voucher/kode redeem dan ingin menukarkannya. Boleh minta informasi mengenai proses penukarannya? Terima kasih! 😊

## 7. Send us a note -> Google Form
Kirim langsung ke `https://docs.google.com/forms/d/e/1FAIpQLSdwXR1L_Xm73PU0_gxT9hTVBV8T8PWe1hef7_7lBwnnkkrJXQ/formResponse`:

```js
await fetch(GOOGLE_FORM_RESPONSE_URL, {
  method: "POST",
  mode: "no-cors",
  body: new URLSearchParams({
    "entry.2142645791": name,
    "entry.613287418": email,
    "entry.1282650865": message,
  }),
})
```
- Wajib diisi: nama, email valid, pesan.
- Saat mengirim, tombol nonaktif bertuliskan "Sending…".
- Setelah fetch berhasil: tampilkan "Message sent" dan kosongkan form.
- Gagal: tampilkan "Message not sent. Please try again." dan pertahankan isian.

## 8. Upload Foto
Foto mengisi slot template aktif secara berurutan (`object-fit: cover`), diproses di browser saja. Foto tiap template disimpan sendiri.

## 9. Tampilan HP (acuan m0–m3, lebar 412px)
- Harus tetap rapi di 360px, tanpa scroll horizontal pada halaman.
- Kartu Inside dan Travel Companion belum punya desain HP: susun ulang isinya secara vertikal, ukuran teks minimal 12px. Tinggi ketiga kartu sama agar halaman tidak melompat.
- Template diskalakan utuh mengikuti lebar layar.
- Area sentuh tombol minimal 44px.

Jangan menambahkan animasi lain. Hormati `prefers-reduced-motion`: ganti isi tanpa gerak.
