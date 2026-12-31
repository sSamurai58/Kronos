export type ThemeName =
  | "Как в системе"
  | "Светлая"
  | "Тёмная"
  | "Neural Network"
  | "Неоновый спектр"
  | "Синий сигнал"
  | "Малиновый импульс"
  | "Изумруд"
  | "Фиолетовый разряд"
  | "Янтарь"
  | "Голубой циан"
  | "Оранжевый"
  | "Песочный"
  | "Алый"
  | "Графит"
  | "ALONE"
  | "Красная дюна"
  | "Тихий Хром";

export type Palette = {
  bg: string;
  card: string;
  raised: string;
  text: string;
  secondary: string;
  muted: string;
  line: string;
  accent: string;
  accentText: string;
  tile: string;
  error: string;
  success: string;
  scheme: "light" | "dark";
};

export const themes: ThemeName[] = [
  "Как в системе",
  "Светлая",
  "Тёмная",
  "Neural Network",
  "Неоновый спектр",
  "Синий сигнал",
  "Малиновый импульс",
  "Изумруд",
  "Фиолетовый разряд",
  "Янтарь",
  "Голубой циан",
  "Оранжевый",
  "Песочный",
  "Алый",
  "Графит",
  "ALONE",
  "Красная дюна",
  "Тихий Хром",
];

const light: Palette = {
  bg: "#f3f7f8",
  card: "#ffffff",
  raised: "#e7eef1",
  text: "#102027",
  secondary: "#4d616b",
  muted: "#5d717a",
  line: "rgba(14, 116, 144, 0.34)",
  accent: "#0e7490",
  accentText: "#ffffff",
  tile: "rgba(14, 116, 144, 0.12)",
  error: "#b42318",
  success: "#157a45",
  scheme: "light",
};

const dark: Palette = {
  bg: "#05080c",
  card: "#0b1218",
  raised: "#101820",
  text: "#f4f7fb",
  secondary: "#8b97a6",
  muted: "#7d8b99",
  line: "rgba(46, 200, 238, 0.42)",
  accent: "#2ec8ee",
  accentText: "#041016",
  tile: "rgba(46, 200, 238, 0.12)",
  error: "#e5484d",
  success: "#4cc38a",
  scheme: "dark",
};

const palettes: Record<string, Omit<Palette, "error" | "success" | "line" | "tile">> = {
  "Neural Network": { bg: "#0F172A", card: "#162033", raised: "#1C2940", text: "#FFFFFF", secondary: "#C7D2FE", muted: "#94A3B8", accent: "#6366F1", accentText: "#FFFFFF", scheme: "dark" },
  "Неоновый спектр": { bg: "#0B070A", card: "#161016", raised: "#221820", text: "#F5F7FF", secondary: "#AEB6C2", muted: "#8B93A0", accent: "#3D5AFE", accentText: "#FFFFFF", scheme: "dark" },
  "Синий сигнал": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#E8ECEF", text: "#000000", secondary: "#001B4A", muted: "#4B5563", accent: "#0067F4", accentText: "#FFFFFF", scheme: "light" },
  "Малиновый импульс": { bg: "#FAFAFA", card: "#FFFFFF", raised: "#E4E4E4", text: "#000000", secondary: "#141414", muted: "#525252", accent: "#FF2C5F", accentText: "#FFFFFF", scheme: "light" },
  Изумруд: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#E7F6F1", text: "#171717", secondary: "#4E525B", muted: "#5C616A", accent: "#02BC73", accentText: "#042F2E", scheme: "light" },
  "Фиолетовый разряд": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#EFF0F5", text: "#000000", secondary: "#120C26", muted: "#525252", accent: "#6027FF", accentText: "#FFFFFF", scheme: "light" },
  Янтарь: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F4F4F4", text: "#141414", secondary: "#3F3F46", muted: "#6B6B6B", accent: "#FFC90F", accentText: "#141414", scheme: "light" },
  "Голубой циан": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#EBF0F3", text: "#003F54", secondary: "#0F4C63", muted: "#4B6B78", accent: "#00D0FF", accentText: "#003040", scheme: "light" },
  Оранжевый: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F6F1F4", text: "#35202F", secondary: "#5C4252", muted: "#6F5A66", accent: "#FF5910", accentText: "#FFFFFF", scheme: "light" },
  Песочный: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F6F1EA", text: "#161616", secondary: "#515151", muted: "#6B6B6B", accent: "#ECCEAA", accentText: "#161616", scheme: "light" },
  Алый: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F4F4F4", text: "#141414", secondary: "#3F3F46", muted: "#6B6B6B", accent: "#FE2C2B", accentText: "#FFFFFF", scheme: "light" },
  Графит: { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F2F2F2", text: "#000000", secondary: "#313131", muted: "#5C5C5C", accent: "#313131", accentText: "#FFFFFF", scheme: "light" },
  ALONE: { bg: "#0E2931", card: "#12484C", raised: "#2B7574", text: "#E2E2E0", secondary: "#D5D5D2", muted: "#B7C4C3", accent: "#861211", accentText: "#FFFFFF", scheme: "dark" },
  "Красная дюна": { bg: "#ECE7D5", card: "#F4F0E4", raised: "#E2DCC8", text: "#30292A", secondary: "#806055", muted: "#837D75", accent: "#A33633", accentText: "#FFFFFF", scheme: "light" },
};

function withAccent(base: Omit<Palette, "error" | "success" | "line" | "tile">): Palette {
  const scheme = base.scheme === "dark" ? dark : light;
  return {
    ...base,
    line: `${base.accent}8C`,
    tile: `${base.accent}29`,
    error: scheme.error,
    success: scheme.success,
  };
}

export function resolvePalette(theme: ThemeName, systemDark: boolean): Palette {
  if (theme === "Светлая") return light;
  if (theme === "Тёмная") return dark;
  if (theme === "Как в системе" || theme === "Тихий Хром") return systemDark ? dark : light;
  const palette = palettes[theme];
  return palette ? withAccent(palette) : systemDark ? dark : light;
}
