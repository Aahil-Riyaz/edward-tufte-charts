export interface RgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

const NAMED_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  cyan: "#00ffff",
  magenta: "#ff00ff",
  orange: "#ffa500",
  purple: "#800080",
  pink: "#ffc0cb",
  brown: "#a52a2a",
  gray: "#808080",
  grey: "#808080",
  lightgray: "#d3d3d3",
  lightgrey: "#d3d3d3",
  darkgray: "#a9a9a9",
  darkgrey: "#a9a9a9",
  silver: "#c0c0c0",
  dimgray: "#696969",
  dimgrey: "#696969",
  slategray: "#708090",
  slategrey: "#708090",
  navy: "#000080",
  teal: "#008080",
  lime: "#00ff00",
  maroon: "#800000",
  olive: "#808000",
  aqua: "#00ffff",
  fuchsia: "#ff00ff",
  crimson: "#dc143c",
  coral: "#ff7f50",
  gold: "#ffd700",
  indigo: "#4b0082",
  violet: "#ee82ee",
  tomato: "#ff6347",
  steelblue: "#4682b4",
  royalblue: "#4169e1",
  forestgreen: "#228b22",
  firebrick: "#b22222",
  ivory: "#fffff0",
  beige: "#f5f5dc",
  whitesmoke: "#f5f5f5",
  gainsboro: "#dcdcdc",
  charcoal: "#36454f",
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function parseHex(hex: string): RgbColor | null {
  const h = hex.slice(1);
  if (h.length === 3 || h.length === 4) {
    const r = parseInt(h[0] + h[0], 16);
    const g = parseInt(h[1] + h[1], 16);
    const b = parseInt(h[2] + h[2], 16);
    const a = h.length === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1;
    if ([r, g, b, a].some((n) => Number.isNaN(n))) return null;
    return { r, g, b, a };
  }
  if (h.length === 6 || h.length === 8) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    if ([r, g, b, a].some((n) => Number.isNaN(n))) return null;
    return { r, g, b, a };
  }
  return null;
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const hn = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = l - c / 2;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hn < 60) [r1, g1, b1] = [c, x, 0];
  else if (hn < 120) [r1, g1, b1] = [x, c, 0];
  else if (hn < 180) [r1, g1, b1] = [0, c, x];
  else if (hn < 240) [r1, g1, b1] = [0, x, c];
  else if (hn < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function parseColor(input: string | undefined): RgbColor | null {
  if (!input) return null;
  const raw = input.trim().toLowerCase();
  if (
    !raw ||
    raw === "none" ||
    raw === "transparent" ||
    raw === "currentcolor" ||
    raw.startsWith("url(")
  ) {
    return null;
  }

  if (raw.startsWith("#")) {
    return parseHex(raw);
  }

  if (NAMED_COLORS[raw]) {
    return parseHex(NAMED_COLORS[raw]);
  }

  const rgbMatch = raw.match(
    /^rgba?\(\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/
  );
  if (rgbMatch) {
    const parseChannel = (val: string): number =>
      val.endsWith("%")
        ? Math.round((parseFloat(val) / 100) * 255)
        : Math.round(parseFloat(val));
    const r = clamp(parseChannel(rgbMatch[1]), 0, 255);
    const g = clamp(parseChannel(rgbMatch[2]), 0, 255);
    const b = clamp(parseChannel(rgbMatch[3]), 0, 255);
    let a = 1;
    if (rgbMatch[4] !== undefined) {
      a = rgbMatch[4].endsWith("%")
        ? parseFloat(rgbMatch[4]) / 100
        : parseFloat(rgbMatch[4]);
      a = clamp(a, 0, 1);
    }
    return { r, g, b, a };
  }

  const hslMatch = raw.match(
    /^hsla?\(\s*([-+]?[\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/
  );
  if (hslMatch) {
    const h = parseFloat(hslMatch[1]);
    const s = clamp(parseFloat(hslMatch[2]) / 100, 0, 1);
    const l = clamp(parseFloat(hslMatch[3]) / 100, 0, 1);
    let a = 1;
    if (hslMatch[4] !== undefined) {
      a = hslMatch[4].endsWith("%")
        ? parseFloat(hslMatch[4]) / 100
        : parseFloat(hslMatch[4]);
      a = clamp(a, 0, 1);
    }
    const { r, g, b } = hslToRgb(h, s, l);
    return { r, g, b, a };
  }

  return null;
}

export function blendOver(fg: RgbColor, bg: RgbColor): RgbColor {
  const a = clamp(fg.a, 0, 1);
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    a: 1,
  };
}

export function relativeLuminance(c: RgbColor): number {
  const toLinear = (channel: number): number => {
    const srgb = channel / 255;
    return srgb <= 0.04045
      ? srgb / 12.92
      : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(c.r);
  const g = toLinear(c.g);
  const b = toLinear(c.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(fg: RgbColor, bg: RgbColor): number {
  const composited = fg.a < 1 ? blendOver(fg, bg) : fg;
  const l1 = relativeLuminance(composited);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function rgbToHsl(c: RgbColor): HslColor {
  const r = c.r / 255;
  const g = c.g / 255;
  const b = c.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) {
    return { h: 0, s: 0, l };
  }
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) {
    h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  } else if (max === g) {
    h = ((b - r) / d + 2) * 60;
  } else {
    h = ((r - g) / d + 4) * 60;
  }
  return { h, s, l };
}

export function isSaturatedColor(c: RgbColor): boolean {
  const { s, l } = rgbToHsl(c);
  return s > 0.35 && l > 0.14 && l < 0.86;
}

export function countDistinctSaturatedHues(colors: RgbColor[]): number {
  const hues: number[] = [];
  for (const c of colors) {
    if (!isSaturatedColor(c)) continue;
    const { h } = rgbToHsl(c);
    const alreadyClustered = hues.some((existing) => {
      const diff = Math.abs(existing - h);
      const circularDiff = Math.min(diff, 360 - diff);
      return circularDiff < 20;
    });
    if (!alreadyClustered) {
      hues.push(h);
    }
  }
  return hues.length;
}
