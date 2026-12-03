// V2 settings panel: which sections show, their order, a few layout choices and motion.

export type SectionId = "hero" | "intro" | "work" | "services" | "process" | "studio" | "faq" | "closing";

export const SECTION_LABELS: Record<SectionId, string> = {
  hero: "Hero",
  intro: "Pengantar",
  work: "Karya",
  services: "Layanan",
  process: "Proses",
  studio: "Studio & zona waktu",
  faq: "FAQ",
  closing: "CTA & footer",
};

export const VARIANTS: Partial<Record<SectionId, { id: string; label: string }[]>> = {
  hero: [
    { id: "c-frame", label: "Orbit tengah V4: bingkai" },
    { id: "c-strip", label: "Orbit tengah V1: strip atas-bawah" },
    { id: "c-stack", label: "Orbit tengah V2: tumpuk di tengah" },
    { id: "c-corners", label: "Orbit tengah V3: empat sudut" },
    { id: "orbit-r", label: "Papan garis + orbit, teks di kanan" },
    { id: "orbit-rb", label: "Orbit, teks kiri + strip berjalan di bawah" },
    { id: "orbit-dial", label: "Orbit dial: roda instrumen, teks kiri + strip berjalan" },
    { id: "orbit", label: "Papan garis + orbit berputar" },
    { id: "sheet", label: "Papan garis + lapisan terurai" },
    { id: "belt", label: "Papan garis + ban berjalan" },
    { id: "numeral", label: "Papan garis + angka besar bergaris" },
    { id: "matrix", label: "Papan garis + matriks 4 kolom" },
    { id: "focus", label: "Papan garis + satu figur besar" },
    { id: "path", label: "Papan garis + jalur proses" },
    { id: "hours", label: "Jam kerja kamu vs kami (orisinal)" },
    { id: "chips", label: "Label miring + iPhone (desain Figma)" },
    { id: "story", label: "Cerita produk di browser" },
    { id: "still", label: "Diam (tampilan akhir saja)" },
  ],
  services: [
    { id: "tabs", label: "Kartu bertab (desain Figma)" },
    { id: "accordion", label: "Daftar besar bisa dibuka" },
  ],
  work: [
    { id: "stack", label: "Kartu bertumpuk" },
    { id: "list", label: "Daftar + preview ikut kursor" },
  ],
  process: [
    { id: "horizontal", label: "Scroll horizontal" },
    { id: "grid", label: "Empat kolom" },
  ],
};

export const NAV_VARIANTS = [
  { id: "bar", label: "Bar putih + dua tombol" },
  { id: "grid", label: "Bar berpetak garis tipis" },
  { id: "pill", label: "Kapsul mengambang" },
  { id: "minimal", label: "Teks saja, warna terbalik" },
];

export type Section = { id: SectionId; on: boolean; variant: string };

export type SiteConfig = {
  sections: Section[];
  nav: string;
  smooth: boolean;
  preloader: boolean;
  cursor: boolean;
  motion: boolean;
  speed: number;
};

const ORDER: SectionId[] = ["hero", "intro", "work", "services", "process", "studio", "faq", "closing"];

export const DEFAULTS: SiteConfig = {
  // Only the hero shows for now; the other sections are switched on one by one in the Atur panel.
  sections: ORDER.map((id) => ({ id, on: id === "hero", variant: VARIANTS[id]?.[0].id ?? "" })),
  nav: "bar",
  smooth: true,
  preloader: true,
  cursor: true,
  motion: true,
  speed: 1,
};

export function encode(c: SiteConfig) {
  const s = c.sections.map((x) => `${x.id}.${+x.on}.${x.variant || "-"}`).join(",");
  return `v11&s=${s}&nv=${c.nav}&sm=${+c.smooth}&pl=${+c.preloader}&cr=${+c.cursor}&mo=${+c.motion}&sp=${c.speed}`;
}

export function decode(hash: string): SiteConfig | null {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  // Links saved before the original heroes carry an older marker and fall back to the defaults.
  if (!p.has("v11") || !p.get("s")) return null;
  const sections: Section[] = [];
  for (const part of p.get("s")!.split(",")) {
    const [id, on, variant] = part.split(".") as [SectionId, string, string];
    if (!ORDER.includes(id) || sections.some((x) => x.id === id)) continue;
    const vs = VARIANTS[id];
    sections.push({ id, on: on === "1", variant: vs?.some((v) => v.id === variant) ? variant : vs?.[0].id ?? "" });
  }
  for (const d of DEFAULTS.sections) if (!sections.some((x) => x.id === d.id)) sections.push(d);
  const sp = Number(p.get("sp"));
  return {
    sections,
    nav: NAV_VARIANTS.some((v) => v.id === p.get("nv")) ? p.get("nv")! : DEFAULTS.nav,
    smooth: p.get("sm") !== "0",
    preloader: p.get("pl") !== "0",
    cursor: p.get("cr") !== "0", // "cu" was the old key: links that turned the old dot off keep the new cursor
    motion: p.get("mo") !== "0",
    speed: sp >= 0.5 && sp <= 2 ? sp : 1,
  };
}
