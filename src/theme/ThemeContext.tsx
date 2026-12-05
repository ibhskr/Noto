import { useSQLiteContext } from "expo-sqlite";
import React, {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { Platform, useColorScheme } from "react-native";

type ThemeMode = "system" | "light" | "dark";
type Palette = { primary: string; secondary: string };
type ThemeColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  secondary: string;
  onPrimary: string;
  success: string;
};

export type BackgroundId =
  | "default"
  | "paper"
  | "mint"
  | "sky"
  | "rose"
  | "slate"
  | "pure";
export const backgrounds: {
  id: BackgroundId;
  name: string;
  light: string;
  dark: string;
}[] = [
  { id: "default", name: "Default", light: "#eee7fd", dark: "#171622" },
  { id: "paper", name: "Paper", light: "#fdf2de", dark: "#1E1A14" },
  { id: "mint", name: "Mint", light: "#dcfae8", dark: "#0F1B16" },
  { id: "sky", name: "Sky", light: "#deedfd", dark: "#0F1A26" },
  { id: "rose", name: "Rose", light: "#d0d49b", dark: "#211219" },
  { id: "slate", name: "Slate", light: "#d5dbe7", dark: "#12151B" },
  { id: "pure", name: "Pure", light: "#FFFFFF", dark: "#000000" },
];

// Built-in system font families only, so no extra packages are needed.
export type FontKey = "system" | "serif" | "mono" | "casual" | "clean";
export const fontOptions: { key: FontKey; name: string; family?: string }[] = [
  { key: "system", name: "System", family: undefined },
  {
    key: "serif",
    name: "Serif",
    family: Platform.select({ ios: "Georgia", default: "serif" }),
  },
  {
    key: "mono",
    name: "Monospace",
    family: Platform.select({ ios: "Menlo", default: "monospace" }),
  },
  {
    key: "casual",
    name: "Handwritten",
    family: Platform.select({ ios: "Noteworthy", default: "casual" }),
  },
  {
    key: "clean",
    name: "Clean",
    family: Platform.select({
      ios: "Avenir Next",
      default: "sans-serif-light",
    }),
  },
];

type ThemeContextValue = {
  mode: ThemeMode;
  palette: Palette;
  colors: ThemeColors;
  isDark: boolean;
  background: BackgroundId;
  fontKey: FontKey;
  fontFamily?: string;
  setMode: (mode: ThemeMode) => void;
  setPrimary: (color: string) => void;
  setSecondary: (color: string) => void;
  setBackground: (id: BackgroundId) => void;
  setFontKey: (key: FontKey) => void;
};

const defaults: Palette = { primary: "#8067D8", secondary: "#E7A6C8" };
const Context = createContext<ThemeContextValue | null>(null);

const lightBase = {
  surface: "rgba(255,255,255,0.82)",
  surfaceAlt: "#EEEAF5",
  text: "#282536",
  muted: "#898597",
  border: "rgba(130,119,157,0.18)",
  onPrimary: "#FFFFFF",
  success: "#4B9B7A",
};
const darkBase = {
  surface: "rgba(43,40,58,0.92)",
  surfaceAlt: "#302C40",
  text: "#F5F1FC",
  muted: "#A7A1B7",
  border: "rgba(220,211,255,0.14)",
  onPrimary: "#FFFFFF",
  success: "#78C5A2",
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const db = useSQLiteContext();
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("system");
  const [palette, setPalette] = useState<Palette>(defaults);
  const [background, setBackgroundState] = useState<BackgroundId>("default");
  const [fontKey, setFontKeyState] = useState<FontKey>("system");
  const isDark =
    mode === "dark" || (mode === "system" && systemScheme === "dark");

  useEffect(() => {
    let active = true;
    (async () => {
      const rows = await db.getAllAsync<{ key: string; value: string }>(
        "SELECT key, value FROM preferences WHERE key IN ('theme_mode','primary_color','secondary_color','background','font')",
      );
      if (!active) return;
      const saved = Object.fromEntries(rows.map((r) => [r.key, r.value]));
      if (
        saved.theme_mode === "light" ||
        saved.theme_mode === "dark" ||
        saved.theme_mode === "system"
      )
        setModeState(saved.theme_mode);
      if (backgrounds.some((b) => b.id === saved.background))
        setBackgroundState(saved.background as BackgroundId);
      if (fontOptions.some((f) => f.key === saved.font))
        setFontKeyState(saved.font as FontKey);
      setPalette({
        primary: saved.primary_color || defaults.primary,
        secondary: saved.secondary_color || defaults.secondary,
      });
    })().catch(console.warn);
    return () => {
      active = false;
    };
  }, [db]);

  const persist = async (key: string, value: string) => {
    await db.runAsync(
      "INSERT OR REPLACE INTO preferences (key, value) VALUES (?, ?)",
      key,
      value,
    );
  };
  const setMode = (value: ThemeMode) => {
    setModeState(value);
    void persist("theme_mode", value);
  };
  const setPrimary = (value: string) => {
    setPalette((p) => ({ ...p, primary: value }));
    void persist("primary_color", value);
  };
  const setSecondary = (value: string) => {
    setPalette((p) => ({ ...p, secondary: value }));
    void persist("secondary_color", value);
  };
  const setBackground = (id: BackgroundId) => {
    setBackgroundState(id);
    void persist("background", id);
  };
  const setFontKey = (key: FontKey) => {
    setFontKeyState(key);
    void persist("font", key);
  };

  const colors = useMemo<ThemeColors>(() => {
    const base = isDark ? darkBase : lightBase;
    const bg = backgrounds.find((b) => b.id === background) ?? backgrounds[0];
    return {
      ...base,
      background: isDark ? bg.dark : bg.light,
      primary: palette.primary,
      secondary: palette.secondary,
    };
  }, [isDark, palette, background]);

  const fontFamily = fontOptions.find((f) => f.key === fontKey)?.family;

  const value = useMemo(
    () => ({
      mode,
      palette,
      colors,
      isDark,
      background,
      fontKey,
      fontFamily,
      setMode,
      setPrimary,
      setSecondary,
      setBackground,
      setFontKey,
    }),
    [mode, palette, colors, isDark, background, fontKey, fontFamily],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAppTheme() {
  const value = useContext(Context);
  if (!value) throw new Error("useAppTheme must be used inside ThemeProvider");
  return value;
}
