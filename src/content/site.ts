// Semua teks website ada di file ini. Ganti isinya tanpa perlu menyentuh komponen.
// Yang bertanda [ISI] masih contoh dan wajib diganti sebelum website dirilis.

export const studio = {
  name: "Agency", // [ISI] nama studio
  city: "Indonesia", // [ISI] kota, misalnya "Mataram, Lombok"
  email: "halo@agency.id", // [ISI] email ber-domain sendiri
  issue: "Edisi No. 01 — 2026",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" }, // [ISI]
    { label: "LinkedIn", href: "https://linkedin.com/" }, // [ISI]
    { label: "Dribbble", href: "https://dribbble.com/" }, // [ISI]
  ],
};

export const hero = {
  lead: "Studio desain & pengembangan digital",
  title: ["Kami merancang", "& membangun", "yang layak", "dibuka dua kali."],
  note: "Website, aplikasi, dan identitas brand. Dikerjakan oleh tim kecil dari riset pertama sampai baris kode terakhir.",
  figure: "FIG. 01 — Showreel / karya utama",
};

// Ditampilkan sebagai "Daftar Isi" majalah
export const services = [
  {
    no: "01",
    title: "Desain Produk & UI/UX",
    desc: "Riset pengguna, alur, wireframe, dan antarmuka yang siap dibangun.",
    page: "04",
  },
  {
    no: "02",
    title: "Pengembangan Web",
    desc: "Website dan web app cepat dengan Next.js, CMS yang bisa kamu edit sendiri.",
    page: "11",
  },
  {
    no: "03",
    title: "Brand & Identitas",
    desc: "Nama, logo, tipografi, warna, dan panduan agar brand konsisten di mana pun.",
    page: "19",
  },
  {
    no: "04",
    title: "Aplikasi & Sistem",
    desc: "Aplikasi mobile, dashboard, dan design system untuk tim yang terus berkembang.",
    page: "26",
  },
  {
    no: "05",
    title: "Perawatan & Growth",
    desc: "Pembaruan rutin, performa, SEO, dan eksperimen untuk menaikkan konversi.",
    page: "33",
  },
];

// [ISI] Semua proyek di bawah adalah contoh. Ganti dengan karya asli.
export const projects = [
  {
    no: "01",
    name: "Nama Proyek Satu",
    client: "Brand kopi lokal",
    year: "2026",
    role: ["Brand", "Website", "E-commerce"],
    summary:
      "Contoh ringkasan: dari kedai satu cabang menjadi toko online yang melayani seluruh Indonesia.",
    tones: ["#b6a58a", "#7d8a72"],
  },
  {
    no: "02",
    name: "Nama Proyek Dua",
    client: "Startup fintech",
    year: "2026",
    role: ["Produk", "UI/UX", "Web app"],
    summary:
      "Contoh ringkasan: dashboard keuangan yang bisa dipakai pemilik usaha tanpa latar akuntansi.",
    tones: ["#8f9bab", "#2f3a48"],
  },
  {
    no: "03",
    name: "Nama Proyek Tiga",
    client: "Resort & villa",
    year: "2025",
    role: ["Website", "Booking", "Fotografi"],
    summary:
      "Contoh ringkasan: website pemesanan langsung yang mengurangi ketergantungan pada OTA.",
    tones: ["#c9a27e", "#5b4636"],
  },
];

export const about = {
  title: "Desainer dan developer di satu meja.",
  body: [
    "Kami studio kecil. Orang yang mendesain halamanmu adalah orang yang ikut menulis kodenya, jadi tidak ada yang hilang di tengah jalan.",
    "Kami bekerja dengan sedikit klien dalam satu waktu, supaya setiap proyek mendapat perhatian penuh.",
  ],
  facts: [
    { k: "Berdiri", v: "20XX" }, // [ISI]
    { k: "Tim inti", v: "X orang" }, // [ISI]
    { k: "Basis", v: "Indonesia" }, // [ISI]
    { k: "Klien", v: "Lokal & luar negeri" },
  ],
};

export const process = [
  {
    no: "I",
    title: "Dengar",
    body: "Satu sesi panjang untuk memahami bisnis, pengguna, dan target. Hasilnya: ruang lingkup, jadwal, dan biaya tertulis.",
    tone: "var(--paper)",
  },
  {
    no: "II",
    title: "Rancang",
    body: "Arah visual, alur, dan desain halaman. Kamu melihat dan mencoba prototipe sebelum satu baris kode produksi ditulis.",
    tone: "var(--paper-2)",
  },
  {
    no: "III",
    title: "Bangun",
    body: "Pengembangan, konten, dan pengujian di berbagai perangkat. Kamu dapat link preview yang diperbarui setiap minggu.",
    tone: "#d9d2c3",
  },
  {
    no: "IV",
    title: "Rawat",
    body: "Rilis, pelatihan singkat untuk timmu, lalu pendampingan setelah website atau aplikasi berjalan.",
    tone: "#cfc6b4",
  },
];

// [ISI] Ganti dengan testimoni asli (nama, jabatan, perusahaan)
export const testimonial = {
  quote:
    "Tulis testimoni asli dari klien di sini. Satu kutipan yang kuat lebih meyakinkan daripada sepuluh yang biasa saja.",
  name: "Nama Klien",
  role: "Jabatan, Nama Perusahaan",
};
