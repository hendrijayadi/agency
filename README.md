# Agency — first draft

Website studio desain & pengembangan dengan arah **Editorial Scroll Story**: tampil seperti majalah yang di-scroll. Dibuat dengan Next.js 16, Tailwind CSS 4, GSAP (ScrollTrigger), dan Lenis.

## Menjalankan

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # cek sebelum deploy
```

Cara deploy paling mudah: import repo ini di [vercel.com](https://vercel.com), tanpa perlu pengaturan tambahan.

## Struktur

```
src/
  app/
    layout.tsx       font, metadata, <html lang="id">
    page.tsx         semua section halaman
    globals.css      design tokens (warna), placeholder gambar, marquee
  components/
    Motion.tsx       semua animasi scroll (Lenis + GSAP)
    Plate.tsx        placeholder gambar → ganti dengan next/image
  content/
    site.ts          SEMUA TEKS ada di sini
```

## Urutan section dan referensinya (dari Notion Reference Library)

| Section | Isi | Referensi |
|---|---|---|
| Hero | Headline besar + jendela lengkung yang membesar jadi layar penuh saat di-scroll | ERA Residence |
| Kata pengantar | Paragraf pembuka dengan drop cap | Studio Emmerer, Kurppa Hosk |
| Daftar isi | Layanan sebagai daftar isi majalah, baris menghitam saat hover | — |
| Marquee | Nama layanan berjalan | — |
| Karya pilihan | Spread majalah, dua gambar bergerak dengan kecepatan berbeda | Spyker |
| Tentang studio | Kolase foto bertumpuk dengan parallax | Casa Mami, Elles Bailey |
| Proses | 4 bab, panel berikutnya menutupi panel sebelumnya | Cyclemon, Loam House |
| Testimoni | Satu kutipan besar | — |
| Kontak + Kolofon | Halaman terakhir gelap, wordmark raksasa | Inferact, TerraFirma |

## Yang wajib diganti sebelum rilis

Semua yang bertanda `[ISI]` di `src/content/site.ts`:

- [ ] Nama studio, kota, email (pakai email ber-domain sendiri, bukan Gmail)
- [ ] Link media sosial
- [ ] 3 proyek contoh → karya asli (nama, klien, tahun, ringkasan)
- [ ] Fakta studio (tahun berdiri, jumlah tim)
- [ ] Testimoni → kutipan asli dengan nama, jabatan, perusahaan
- [ ] Semua `Plate` (kotak bertanda FIG.) → foto/mockup asli. Hero cocok diisi video showreel.

Sengaja **tidak ada** angka statistik, logo klien, atau link "studi kasus" palsu. Tambahkan hanya kalau datanya asli dan halamannya sudah ada.

## Mengubah tampilan

- Warna: ubah variabel di bagian atas `globals.css` (`--paper`, `--ink`, `--accent`).
- Font: Instrument Serif (judul) + Geist (teks). Ganti di `layout.tsx`.
- Animasi: semua di `Motion.tsx`, dikendalikan atribut `data-hero`, `data-arch`, `data-speed`, `data-reveal`, `data-stack`. Pengguna dengan pengaturan *reduced motion* otomatis mendapat versi tanpa animasi.

## Langkah berikutnya

1. Isi konten asli.
2. Halaman studi kasus per proyek (`src/app/karya/[slug]/page.tsx`).
3. Form kontak (misalnya Resend) dan analytics.
4. Versi bahasa Inggris bila menyasar klien luar negeri.
