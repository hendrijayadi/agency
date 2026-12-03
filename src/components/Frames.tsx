// Line drawings that stand in for project imagery until real work is added.
// They are drawn in the same construction style as the hero.

export function BrowserFrame() {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Line drawing of a web app screen">
      <rect x="20" y="20" width="600" height="360" rx="10" className="ln" />
      <line x1="20" y1="56" x2="620" y2="56" className="ln" />
      <circle cx="44" cy="38" r="5" className="ln" />
      <circle cx="62" cy="38" r="5" className="ln" />
      <circle cx="80" cy="38" r="5" className="ln" />
      <rect x="40" y="76" width="130" height="284" rx="6" className="gd" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="56" y={96 + i * 30} width={90 - i * 8} height="10" rx="5" className="ln" />
      ))}
      <rect x="190" y="76" width="410" height="54" rx="6" className="ln" />
      <rect x="206" y="94" width="160" height="18" rx="4" className="fill" />
      <rect x="190" y="146" width="200" height="214" rx="6" className="ln" />
      <rect x="400" y="146" width="200" height="214" rx="6" className="ln" />
      <path d="M210 330 L250 300 L290 312 L330 262 L370 276" className="ln" />
      <circle cx="500" cy="236" r="56" className="ln" />
      <path d="M500 180 A56 56 0 0 1 553 254" className="fill-stroke" />
      <line x1="0" y1="20" x2="640" y2="20" className="gd" />
      <line x1="0" y1="380" x2="640" y2="380" className="gd" />
    </svg>
  );
}

export function PhoneFrame() {
  return (
    <svg viewBox="0 0 320 400" role="img" aria-label="Line drawing of a mobile booking screen">
      <rect x="90" y="20" width="160" height="340" rx="24" className="ln" />
      <rect x="140" y="30" width="60" height="10" rx="5" className="ln" />
      <rect x="106" y="62" width="90" height="12" rx="4" className="fill" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={i} cx={114 + i * 19} cy="102" r="7" className={i === 3 ? "fill" : "ln"} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="106" y={128 + i * 46} width="128" height="36" rx="8" className="ln" />
      ))}
      <rect x="106" y="304" width="128" height="34" rx="17" className="fill" />
      <line x1="40" y1="20" x2="300" y2="20" className="gd" />
      <line x1="40" y1="360" x2="300" y2="360" className="gd" />
      <line x1="90" y1="0" x2="90" y2="380" className="gd" />
      <line x1="250" y1="0" x2="250" y2="380" className="gd" />
    </svg>
  );
}

export function MarkFrame() {
  return (
    <svg viewBox="0 0 320 400" role="img" aria-label="Construction drawing of a round logo mark">
      <circle cx="160" cy="190" r="110" className="gd" />
      <circle cx="160" cy="190" r="70" className="gd" />
      <line x1="20" y1="190" x2="300" y2="190" className="gd" />
      <line x1="160" y1="50" x2="160" y2="330" className="gd" />
      <path d="M90 190 A70 70 0 0 1 230 190 L200 190 A40 40 0 0 0 120 190 Z" className="fill" />
      <path d="M90 190 A70 70 0 0 0 230 190" className="ln" />
      <circle cx="160" cy="230" r="14" className="ln" />
      <rect x="100" y="350" width="120" height="12" rx="3" className="ln" />
    </svg>
  );
}
