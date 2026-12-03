// Wireframe lab configuration: every section, its layout variants and animation
// options. References come from the Notion Reference Library.

export type Ref = { name: string; url: string };

export type Variant = { id: string; label: string; ref?: Ref; anims: string[] };

export type SectionDef = { id: string; label: string; variants: Variant[] };

export const REFS = {
  era: { name: "ERA Residence", url: "https://www.era-residence.com/" },
  spyker: { name: "Spyker", url: "https://www.spykercars.com/" },
  casamami: { name: "Casa Mami", url: "https://www.casamami.co/" },
  cyclemon: { name: "Cyclemon", url: "https://cyclemon.com/" },
  loam: { name: "Loam House", url: "https://residences.loamhouse.com.au/" },
  dsgn: { name: "dsgn interior", url: "https://dsgninterior.se/" },
  vander: { name: "Vander Hotel", url: "https://www.vanderhotel.com/" },
  awe: { name: "Awe Studios", url: "https://awestudios.co/" },
  keffi: { name: "Studio Keffi", url: "https://studiokeffi.com/" },
  phenomenon: { name: "Phenomenon", url: "https://phenomenonstudio.com/" },
  emmerer: { name: "Studio Emmerer", url: "https://www.a1.gallery/website/studio-emmerer" },
  orchestrated: { name: "Orchestrated", url: "https://orchestrated.nl/" },
  premotio: { name: "premotio", url: "https://emotion-agency.com" },
  chaosmos: { name: "Chaosmos Studio", url: "https://chaosmos.studio/" },
  helloworld: { name: "Hello World Studio", url: "https://www.hello-world.studio/" },
  montreal: { name: "PP Neue Montreal", url: "https://www.a1.gallery/website/pp-neue-montreal" },
  siman: { name: "Siman Li", url: "https://www.siman.li/" },
  quynh: { name: "Quynh", url: "https://quynh.moe/" },
} satisfies Record<string, Ref>;

// Animation names shown in the panel.
export const ANIM_LABELS: Record<string, string> = {
  none: "Tanpa animasi",
  "lines-up": "Teks naik per baris",
  "arch-expand": "Jendela lengkung membesar (scroll)",
  parallax: "Parallax (kecepatan berbeda)",
  "letters-rise": "Huruf naik satu per satu",
  "words-scrub": "Kata menyala saat di-scroll",
  "mask-reveal": "Gambar terbuka dari bawah",
  horizontal: "Scroll horizontal (pinned)",
  stack: "Panel menumpuk (sticky)",
  "hover-preview": "Preview gambar ikut kursor",
  "fade-up": "Muncul pelan dari bawah",
  marquee: "Berjalan (marquee)",
  pinned: "Judul diam, isi bergerak (pinned)",
  chapters: "Judul berganti per bab (scroll)",
  "project-swap": "Gambar proyek bergantian (scroll)",
  "draw-cover": "Garis tergambar + panel gelap menutup",
  "split-stream": "Kolom kiri diam, gambar mengalir",
};

export const SECTIONS: SectionDef[] = [
  {
    id: "hero",
    label: "Hero",
    variants: [
      { id: "cinema", label: "Rekomendasi 1: Sinematik layar penuh", ref: REFS.loam, anims: ["chapters", "none"] },
      { id: "showcase", label: "Rekomendasi 2: Karya sebagai hero", ref: REFS.dsgn, anims: ["project-swap", "none"] },
      { id: "drawn", label: "Rekomendasi 3: Sapaan + gambar garis", ref: REFS.siman, anims: ["draw-cover", "lines-up", "none"] },
      { id: "split", label: "Rekomendasi 4: Layar terbelah + jam studio", ref: REFS.quynh, anims: ["split-stream", "none"] },
      { id: "arch", label: "Pernyataan + jendela lengkung", ref: REFS.era, anims: ["arch-expand", "lines-up", "none"] },
      { id: "float", label: "Judul besar + foto melayang", ref: REFS.vander, anims: ["parallax", "lines-up", "none"] },
      { id: "wordmark", label: "Logo raksasa + tagline", ref: REFS.awe, anims: ["letters-rise", "lines-up", "none"] },
    ],
  },
  {
    id: "intro",
    label: "Pengantar",
    variants: [
      { id: "statement", label: "Paragraf besar", ref: REFS.montreal, anims: ["words-scrub", "lines-up", "none"] },
      { id: "collage", label: "Pernyataan + kolase foto", ref: REFS.casamami, anims: ["parallax", "fade-up", "none"] },
    ],
  },
  {
    id: "work",
    label: "Karya pilihan",
    variants: [
      { id: "spread", label: "Spread majalah", ref: REFS.spyker, anims: ["parallax", "mask-reveal", "none"] },
      { id: "horizontal", label: "Galeri horizontal", ref: REFS.premotio, anims: ["horizontal", "none"] },
      { id: "stack", label: "Kartu bertumpuk", ref: REFS.dsgn, anims: ["stack", "none"] },
      { id: "list", label: "Daftar + preview", ref: REFS.orchestrated, anims: ["hover-preview", "fade-up", "none"] },
    ],
  },
  {
    id: "services",
    label: "Layanan",
    variants: [
      { id: "accordion", label: "Daftar besar bisa dibuka", ref: REFS.awe, anims: ["fade-up", "none"] },
      { id: "sticky", label: "Judul sticky di kiri", ref: REFS.keffi, anims: ["pinned", "fade-up", "none"] },
    ],
  },
  {
    id: "process",
    label: "Proses",
    variants: [
      { id: "panels", label: "Panel menutupi panel", ref: REFS.cyclemon, anims: ["stack", "none"] },
      { id: "chapters", label: "Gambar diam, bab bergerak", ref: REFS.loam, anims: ["pinned", "none"] },
      { id: "grid", label: "Empat langkah sejajar", ref: REFS.phenomenon, anims: ["fade-up", "none"] },
    ],
  },
  {
    id: "proof",
    label: "Testimoni",
    variants: [
      { id: "quote", label: "Satu kutipan besar", ref: REFS.emmerer, anims: ["lines-up", "words-scrub", "none"] },
      { id: "marquee", label: "Kutipan berjalan", ref: REFS.keffi, anims: ["marquee", "none"] },
    ],
  },
  {
    id: "footer",
    label: "CTA & footer",
    variants: [
      { id: "giant", label: "Wordmark raksasa", ref: REFS.chaosmos, anims: ["letters-rise", "none"] },
      { id: "band", label: "Blok CTA penuh + footer", ref: REFS.helloworld, anims: ["fade-up", "none"] },
    ],
  },
];

export type SectionState = { id: string; on: boolean; variant: string; anim: string };

export type LabConfig = {
  sections: SectionState[];
  smooth: boolean;
  preloader: boolean;
  cursor: boolean;
  speed: number; // 0.5 = slower, 2 = faster
};

export const DEFAULT_CONFIG: LabConfig = {
  sections: SECTIONS.map((s) => ({ id: s.id, on: true, variant: s.variants[0].id, anim: s.variants[0].anims[0] })),
  smooth: true,
  preloader: true,
  cursor: false,
  speed: 1,
};

export const sectionDef = (id: string) => SECTIONS.find((s) => s.id === id)!;
export const variantDef = (sid: string, vid: string) =>
  sectionDef(sid).variants.find((v) => v.id === vid) ?? sectionDef(sid).variants[0];

// Config travels in the URL hash so a layout can be shared as a link.
export function encodeConfig(c: LabConfig): string {
  const s = c.sections.map((x) => `${x.id}.${x.on ? 1 : 0}.${x.variant}.${x.anim}`).join(",");
  return `s=${s}&sm=${+c.smooth}&pl=${+c.preloader}&cu=${+c.cursor}&sp=${c.speed}`;
}

export function decodeConfig(hash: string): LabConfig | null {
  try {
    const p = new URLSearchParams(hash.replace(/^#/, ""));
    const s = p.get("s");
    if (!s) return null;
    const sections: SectionState[] = [];
    for (const part of s.split(",")) {
      const [id, on, variant, anim] = part.split(".");
      const def = SECTIONS.find((d) => d.id === id);
      if (!def) continue;
      const v = def.variants.find((x) => x.id === variant) ?? def.variants[0];
      sections.push({ id, on: on === "1", variant: v.id, anim: v.anims.includes(anim) ? anim : v.anims[0] });
    }
    for (const d of SECTIONS) if (!sections.find((x) => x.id === d.id)) sections.push(DEFAULT_CONFIG.sections.find((x) => x.id === d.id)!);
    const speed = Number(p.get("sp"));
    return {
      sections,
      smooth: p.get("sm") !== "0",
      preloader: p.get("pl") !== "0",
      cursor: p.get("cu") === "1",
      speed: speed >= 0.25 && speed <= 3 ? speed : 1,
    };
  } catch {
    return null;
  }
}
