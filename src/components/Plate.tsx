type PlateProps = {
  tone: string;
  fig: string;
  label?: string;
  className?: string;
  speed?: number;
  style?: React.CSSProperties;
};

/**
 * Placeholder gambar. Ganti isinya dengan <Image> dari next/image
 * (foto proyek, mockup, atau video) saat karya asli sudah siap.
 */
export function Plate({ tone, fig, label, className = "", speed, style }: PlateProps) {
  return (
    <figure
      className={`plate ${className}`}
      style={{ ["--tone" as string]: tone, ...style }}
      data-speed={speed}
    >
      <figcaption className="eyebrow absolute bottom-3 left-3 z-10 text-paper/90">
        {fig}
        {label ? <span className="block opacity-70 normal-case tracking-normal">{label}</span> : null}
      </figcaption>
    </figure>
  );
}
