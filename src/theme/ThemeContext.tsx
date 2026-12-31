import { File, Paths } from "expo-file-system";
import { useSQLiteContext } from "expo-sqlite";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ImageSourcePropType, Platform, useColorScheme } from "react-native";

// The photo shown until the user picks their own
const defaultBackground = require("../../assets/images/default-bg.jpg");

type ThemeMode = "system" | "light" | "dark";
type Palette = { primary: string; secondary: string };
type ThemeColors = {
  background: string; // transparent, so the screen background shows through
  page: string; // the solid page colour
  surface: string;
  glassEdge: string;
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
  { id: "default", name: "Default", light: "#F2F2F8", dark: "#0E0E14" },
  { id: "paper", name: "Paper", light: "#fdf2de", dark: "#1E1A14" },
  { id: "mint", name: "Mint", light: "#dcfae8", dark: "#0F1B16" },
  { id: "sky", name: "Sky", light: "#deedfd", dark: "#0F1A26" },
  { id: "rose", name: "Rose", light: "#fde7ee", dark: "#211219" },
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
  backgroundImage: string | null; // the user's own photo, if any
  backgroundSource: ImageSourcePropType; // the photo to show
  imageOpacity: number; // 0 to 100
  setImageOpacity: (value: number) => void;
  fontKey: FontKey;
  fontFamily?: string;
  setMode: (mode: ThemeMode) => void;
  setPrimary: (color: string) => void;
  setSecondary: (color: string) => void;
  setBackground: (id: BackgroundId) => void;
  setBackgroundImage: (uri: string | null) => Promise<void>;
  setFontKey: (key: FontKey) => void;
};

const defaults: Palette = { primary: "#8067D8", secondary: "#E7A6C8" };
const Context = createContext<ThemeContextValue | null>(null);

const lightBase = {
  surface: "rgba(255,255,255,0.66)",
  glassEdge: "rgba(255,255,255,0.95)",
  surfaceAlt: "rgba(238,234,245,0.75)",
  text: "#282536",
  muted: "#66627A",
  border: "rgba(130,119,157,0.18)",
  onPrimary: "#FFFFFF",
  success: "#4B9B7A",
};
const darkBase = {
  surface: "rgba(38,36,52,0.72)",
  glassEdge: "rgba(255,255,255,0.12)",
  surfaceAlt: "rgba(48,44,64,0.8)",
  text: "#F5F1FC",
  muted: "#BDB7CC",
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
  const [imageName, setImageName] = useState("");
  const [imageOpacity, setImageOpacityState] = useState(70);
  const [fontKey, setFontKeyState] = useState<FontKey>("system");
  const isDark =
    mode === "dark" || (mode === "system" && systemScheme === "dark");

  useEffect(() => {
    let active = true;
    (async () => {
      const rows = await db.getAllAsync<{ key: string; value: string }>(
        "SELECT key, value FROM preferences",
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
      setImageName(saved.background_image || "");
      if (saved.background_opacity !== undefined)
        setImageOpacityState(Number(saved.background_opacity));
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

  const setImageOpacity = (value: number) => {
    const safe = Math.min(100, Math.max(0, value)); // stay within 0 to 100
    setImageOpacityState(safe);
    void persist("background_opacity", String(safe));
  };

  // Copy the photo into the app's own folder so it stays after a restart.
  const setBackgroundImage = async (uri: string | null) => {
    let name = "";
    if (uri) {
      const extension = uri.split(".").pop() || "jpg";
      name = `background-${Date.now()}.${extension}`;
      await new File(uri).copy(new File(Paths.document, name));
    }
    await persist("background_image", name);
    setImageName(name);
    if (imageName) {
      const old = new File(Paths.document, imageName);
      if (old.exists) old.delete();
    }
  };

  const colors = useMemo<ThemeColors>(() => {
    const base = isDark ? darkBase : lightBase;
    const bg = backgrounds.find((b) => b.id === background) ?? backgrounds[0];
    return {
      ...base,
      background: "transparent",
      page: isDark ? bg.dark : bg.light,
      primary: palette.primary,
      secondary: palette.secondary,
    };
  }, [isDark, palette, background]);

  const fontFamily = fontOptions.find((f) => f.key === fontKey)?.family;
  const backgroundImage = imageName
    ? new File(Paths.document, imageName).uri
    : null;

  const value = {
    mode,
    palette,
    colors,
    isDark,
    background,
    backgroundImage,
    backgroundSource: backgroundImage
      ? { uri: backgroundImage }
      : defaultBackground,
    imageOpacity,
    setImageOpacity,
    fontKey,
    fontFamily,
    setMode,
    setPrimary,
    setSecondary,
    setBackground,
    setBackgroundImage,
    setFontKey,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAppTheme() {
  const value = useContext(Context);
  if (!value) throw new Error("useAppTheme must be used inside ThemeProvider");
  return value;
}
