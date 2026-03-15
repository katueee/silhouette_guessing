// 動物SVGパス定義 - シルエットとカラー両方で使用
export interface AnimalDef {
  id: string;
  name: string;
  emoji: string;
  color: string;
  // SVGのviewBox="0 0 200 200"前提のパス
  svgPath: string;
}

export const animals: AnimalDef[] = [
  {
    id: "dog",
    name: "いぬ",
    emoji: "🐶",
    color: "#8B6914",
    svgPath: `
      <ellipse cx="100" cy="120" rx="45" ry="50" fill="FILL"/>
      <circle cx="100" cy="70" r="32" fill="FILL"/>
      <ellipse cx="72" cy="48" rx="14" ry="22" fill="FILL" transform="rotate(-15 72 48)"/>
      <ellipse cx="128" cy="48" rx="14" ry="22" fill="FILL" transform="rotate(15 128 48)"/>
      <circle cx="90" cy="64" r="5" fill="WHITE"/>
      <circle cx="110" cy="64" r="5" fill="WHITE"/>
      <circle cx="90" cy="64" r="3" fill="DARK"/>
      <circle cx="110" cy="64" r="3" fill="DARK"/>
      <ellipse cx="100" cy="78" rx="6" ry="4" fill="DARK"/>
      <ellipse cx="65" cy="170" rx="10" ry="14" fill="FILL"/>
      <ellipse cx="85" cy="172" rx="10" ry="14" fill="FILL"/>
      <ellipse cx="115" cy="172" rx="10" ry="14" fill="FILL"/>
      <ellipse cx="135" cy="170" rx="10" ry="14" fill="FILL"/>
      <ellipse cx="155" cy="120" rx="8" ry="5" fill="FILL" transform="rotate(-30 155 120)"/>
    `,
  },
  {
    id: "cat",
    name: "ねこ",
    emoji: "🐱",
    color: "#FF9944",
    svgPath: `
      <ellipse cx="100" cy="125" rx="40" ry="45" fill="FILL"/>
      <circle cx="100" cy="75" r="30" fill="FILL"/>
      <polygon points="74,55 60,20 85,45" fill="FILL"/>
      <polygon points="126,55 140,20 115,45" fill="FILL"/>
      <ellipse cx="88" cy="70" rx="5" ry="6" fill="WHITE"/>
      <ellipse cx="112" cy="70" rx="5" ry="6" fill="WHITE"/>
      <ellipse cx="88" cy="70" rx="3" ry="5" fill="DARK"/>
      <ellipse cx="112" cy="70" rx="3" ry="5" fill="DARK"/>
      <ellipse cx="100" cy="82" rx="4" ry="3" fill="#FF6B8A"/>
      <line x1="65" y1="75" x2="40" y2="70" stroke="DARK" stroke-width="1.5"/>
      <line x1="65" y1="80" x2="40" y2="82" stroke="DARK" stroke-width="1.5"/>
      <line x1="135" y1="75" x2="160" y2="70" stroke="DARK" stroke-width="1.5"/>
      <line x1="135" y1="80" x2="160" y2="82" stroke="DARK" stroke-width="1.5"/>
      <ellipse cx="70" cy="172" rx="10" ry="12" fill="FILL"/>
      <ellipse cx="90" cy="174" rx="10" ry="12" fill="FILL"/>
      <ellipse cx="110" cy="174" rx="10" ry="12" fill="FILL"/>
      <ellipse cx="130" cy="172" rx="10" ry="12" fill="FILL"/>
      <path d="M140,125 Q170,110 160,140" fill="FILL" stroke="FILL" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: "rabbit",
    name: "うさぎ",
    emoji: "🐰",
    color: "#FFB6C1",
    svgPath: `
      <ellipse cx="100" cy="130" rx="38" ry="42" fill="FILL"/>
      <circle cx="100" cy="85" r="28" fill="FILL"/>
      <ellipse cx="82" cy="40" rx="10" ry="35" fill="FILL"/>
      <ellipse cx="118" cy="40" rx="10" ry="35" fill="FILL"/>
      <ellipse cx="82" cy="40" rx="5" ry="25" fill="#FF8FAF"/>
      <ellipse cx="118" cy="40" rx="5" ry="25" fill="#FF8FAF"/>
      <circle cx="90" cy="80" r="4" fill="WHITE"/>
      <circle cx="110" cy="80" r="4" fill="WHITE"/>
      <circle cx="90" cy="80" r="2.5" fill="DARK"/>
      <circle cx="110" cy="80" r="2.5" fill="DARK"/>
      <ellipse cx="100" cy="90" rx="3" ry="2.5" fill="#FF6B8A"/>
      <ellipse cx="75" cy="174" rx="12" ry="10" fill="FILL"/>
      <ellipse cx="100" cy="176" rx="12" ry="10" fill="FILL"/>
      <ellipse cx="125" cy="174" rx="12" ry="10" fill="FILL"/>
    `,
  },
  {
    id: "bear",
    name: "くま",
    emoji: "🐻",
    color: "#8B4513",
    svgPath: `
      <ellipse cx="100" cy="125" rx="48" ry="52" fill="FILL"/>
      <circle cx="100" cy="72" r="35" fill="FILL"/>
      <circle cx="68" cy="48" r="15" fill="FILL"/>
      <circle cx="132" cy="48" r="15" fill="FILL"/>
      <circle cx="68" cy="48" r="8" fill="LIGHTER"/>
      <circle cx="132" cy="48" r="8" fill="LIGHTER"/>
      <circle cx="88" cy="66" r="5" fill="WHITE"/>
      <circle cx="112" cy="66" r="5" fill="WHITE"/>
      <circle cx="88" cy="66" r="3" fill="DARK"/>
      <circle cx="112" cy="66" r="3" fill="DARK"/>
      <ellipse cx="100" cy="80" rx="5" ry="4" fill="DARK"/>
      <ellipse cx="100" cy="120" rx="22" ry="18" fill="LIGHTER"/>
      <ellipse cx="62" cy="174" rx="14" ry="12" fill="FILL"/>
      <ellipse cx="88" cy="178" rx="14" ry="12" fill="FILL"/>
      <ellipse cx="112" cy="178" rx="14" ry="12" fill="FILL"/>
      <ellipse cx="138" cy="174" rx="14" ry="12" fill="FILL"/>
    `,
  },
  {
    id: "chick",
    name: "ひよこ",
    emoji: "🐤",
    color: "#FFD700",
    svgPath: `
      <ellipse cx="100" cy="130" rx="38" ry="40" fill="FILL"/>
      <circle cx="100" cy="78" r="30" fill="FILL"/>
      <circle cx="88" cy="72" r="5" fill="WHITE"/>
      <circle cx="112" cy="72" r="5" fill="WHITE"/>
      <circle cx="88" cy="72" r="3" fill="DARK"/>
      <circle cx="112" cy="72" r="3" fill="DARK"/>
      <polygon points="100,82 92,90 108,90" fill="#FF8C00"/>
      <path d="M95,50 Q85,30 100,38 Q115,30 105,50" fill="FILL"/>
      <ellipse cx="60" cy="130" rx="15" ry="8" fill="FILL" transform="rotate(-20 60 130)"/>
      <ellipse cx="140" cy="130" rx="15" ry="8" fill="FILL" transform="rotate(20 140 130)"/>
      <ellipse cx="85" cy="174" rx="12" ry="10" fill="#FF8C00"/>
      <ellipse cx="115" cy="174" rx="12" ry="10" fill="#FF8C00"/>
    `,
  },
  {
    id: "elephant",
    name: "ぞう",
    emoji: "🐘",
    color: "#87A4C2",
    svgPath: `
      <ellipse cx="100" cy="120" rx="55" ry="48" fill="FILL"/>
      <circle cx="100" cy="65" r="35" fill="FILL"/>
      <ellipse cx="62" cy="60" rx="22" ry="28" fill="FILL"/>
      <ellipse cx="138" cy="60" rx="22" ry="28" fill="FILL"/>
      <ellipse cx="62" cy="60" rx="14" ry="18" fill="LIGHTER"/>
      <ellipse cx="138" cy="60" rx="14" ry="18" fill="LIGHTER"/>
      <circle cx="82" cy="58" r="4" fill="WHITE"/>
      <circle cx="118" cy="58" r="4" fill="WHITE"/>
      <circle cx="82" cy="58" r="2.5" fill="DARK"/>
      <circle cx="118" cy="58" r="2.5" fill="DARK"/>
      <path d="M100,78 Q95,100 88,130 Q85,140 95,138 Q100,130 105,138 Q115,140 112,130 Q105,100 100,78" fill="FILL"/>
      <ellipse cx="65" cy="172" rx="14" ry="16" fill="FILL"/>
      <ellipse cx="88" cy="175" rx="12" ry="16" fill="FILL"/>
      <ellipse cx="112" cy="175" rx="12" ry="16" fill="FILL"/>
      <ellipse cx="135" cy="172" rx="14" ry="16" fill="FILL"/>
    `,
  },
];

// SVGパスの色を置換するヘルパー
export function renderAnimalSvg(animal: AnimalDef, mode: "color" | "silhouette"): string {
  if (mode === "silhouette") {
    return animal.svgPath
      .replace(/FILL/g, "#2D2D2D")
      .replace(/WHITE/g, "#2D2D2D")
      .replace(/DARK/g, "#2D2D2D")
      .replace(/LIGHTER/g, "#2D2D2D")
      .replace(/#FF6B8A/g, "#2D2D2D")
      .replace(/#FF8FAF/g, "#2D2D2D")
      .replace(/#FF8C00/g, "#2D2D2D")
      .replace(/stroke="[^"]*"/g, 'stroke="#2D2D2D"');
  }
  // color mode
  const lighter = lightenColor(animal.color, 40);
  return animal.svgPath
    .replace(/FILL/g, animal.color)
    .replace(/WHITE/g, "#FFFFFF")
    .replace(/DARK/g, "#333333")
    .replace(/LIGHTER/g, lighter);
}

function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + percent);
  const g = Math.min(255, ((num >> 8) & 0xff) + percent);
  const b = Math.min(255, (num & 0xff) + percent);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}
