import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "../components/AppText";
import { BackgroundPicker } from "../components/BackgroundPicker";
import { GlassCard } from "../components/GlassCard";
import { backgrounds, fontOptions, useAppTheme } from "../theme/ThemeContext";

type Mode = "system" | "light" | "dark";
type IconName = React.ComponentProps<typeof Ionicons>["name"];

const swatches = [
  "#8067D8",
  "#5B8DEF",
  "#269B83",
  "#E18A55",
  "#D96C9B",
  "#C5A33D",
  "#303846",
  "#E35D6A",
];
const secondarySwatches = [
  "#E7A6C8",
  "#A8C7F4",
  "#A7DDC8",
  "#F6C49F",
  "#F3B4C9",
  "#E9D68E",
  "#A9B4C6",
  "#F1A4A4",
];

const modes: { value: Mode; label: string; icon: IconName }[] = [
  { value: "system", label: "System default", icon: "phone-portrait-outline" },
  { value: "light", label: "Light", icon: "sunny-outline" },
  { value: "dark", label: "Dark", icon: "moon-outline" },
];

export default function SettingsScreen() {
  const {
    colors,
    mode,
    setMode,
    palette,
    setPrimary,
    setSecondary,
    isDark,
    background,
    setBackground,
    fontKey,
    setFontKey,
  } = useAppTheme();

  const router = useRouter();
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const sectionHeading = (title: string, subtitle: string) => (
    <>
      <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>
      <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 16 }}>
        {subtitle}
      </Text>
    </>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 50 }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: colors.muted,
            letterSpacing: 2,
            fontSize: 10,
            fontWeight: "800",
          }}
        >
          MAKE IT YOURS
        </Text>
        <Pressable
          onPress={goBack}
          hitSlop={10}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Ionicons name="chevron-back" size={20} color={colors.primary} />
          <Text style={{ color: colors.primary, fontWeight: "700" }}>Back</Text>
        </Pressable>
      </View>

      <Text
        style={{
          color: colors.text,
          fontSize: 31,
          fontWeight: "800",
          marginTop: 8,
        }}
      >
        Appearance
      </Text>
      <Text style={{ color: colors.muted, marginTop: 7, marginBottom: 26 }}>
        A little colour can change the whole mood.
      </Text>

      <GlassCard style={{ marginBottom: 17 }}>
        {sectionHeading(
          "Display theme",
          "Choose how Noto looks on your device.",
        )}
        <View style={{ gap: 9 }}>
          {modes.map((m) => {
            const active = mode === m.value;
            return (
              <Pressable
                key={m.value}
                onPress={() => setMode(m.value)}
                style={[
                  styles.choice,
                  {
                    backgroundColor: active
                      ? colors.primary
                      : colors.surfaceAlt,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Ionicons
                    name={m.icon}
                    size={18}
                    color={active ? "#fff" : colors.text}
                  />
                  <Text
                    style={{
                      color: active ? "#fff" : colors.text,
                      fontWeight: "700",
                    }}
                  >
                    {m.label}
                  </Text>
                </View>
                {active && <Ionicons name="checkmark" size={18} color="#fff" />}
              </Pressable>
            );
          })}
        </View>
      </GlassCard>

      <GlassCard style={{ marginBottom: 17 }}>
        {sectionHeading("Background", "The page colour behind your notes.")}
        <View style={styles.swatches}>
          {backgrounds.map((b) => {
            const active = background === b.id;
            const fill = isDark ? b.dark : b.light;
            return (
              <Pressable
                key={b.id}
                onPress={() => setBackground(b.id)}
                style={{ alignItems: "center", gap: 5 }}
              >
                <View
                  style={[
                    styles.swatch,
                    {
                      backgroundColor: fill,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  {active && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color={colors.primary}
                    />
                  )}
                </View>
                <Text style={{ color: colors.muted, fontSize: 10 }}>
                  {b.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </GlassCard>

      <BackgroundPicker />

      <GlassCard style={{ marginBottom: 17 }}>
        {sectionHeading("Font style", "Applies to every screen in the app.")}
        <View style={{ gap: 9 }}>
          {fontOptions.map((f) => {
            const active = fontKey === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFontKey(f.key)}
                style={[
                  styles.choice,
                  {
                    backgroundColor: active
                      ? colors.primary
                      : colors.surfaceAlt,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? "#fff" : colors.text,
                    fontWeight: "700",
                    fontFamily: f.family,
                  }}
                >
                  Aa {f.name}
                </Text>
                {active && <Ionicons name="checkmark" size={18} color="#fff" />}
              </Pressable>
            );
          })}
        </View>
      </GlassCard>

      <GlassCard style={{ marginBottom: 17 }}>
        {sectionHeading(
          "Primary colour",
          "Buttons, progress and active elements.",
        )}
        <View style={styles.swatches}>
          {swatches.map((color) => (
            <Pressable
              key={color}
              onPress={() => setPrimary(color)}
              style={[
                styles.swatch,
                {
                  backgroundColor: color,
                  borderColor:
                    palette.primary === color ? colors.text : "transparent",
                },
              ]}
            >
              {palette.primary === color ? (
                <Ionicons name="checkmark" size={20} color="#fff" />
              ) : null}
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <GlassCard style={{ marginBottom: 17 }}>
        {sectionHeading(
          "Secondary colour",
          "Decorative accents and highlights.",
        )}
        <View style={styles.swatches}>
          {secondarySwatches.map((color) => (
            <Pressable
              key={color}
              onPress={() => setSecondary(color)}
              style={[
                styles.swatch,
                {
                  backgroundColor: color,
                  borderColor:
                    palette.secondary === color ? colors.text : "transparent",
                },
              ]}
            >
              {palette.secondary === color ? (
                <Ionicons name="checkmark" size={20} color="#45364B" />
              ) : null}
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <View
        style={[
          styles.preview,
          { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
        ]}
      >
        <Text
          style={{
            color: colors.muted,
            fontSize: 10,
            letterSpacing: 1.5,
            fontWeight: "800",
          }}
        >
          LIVE PREVIEW
        </Text>
        <View style={{ flexDirection: "row", gap: 9, marginTop: 14 }}>
          <View
            style={{
              flex: 1,
              height: 48,
              borderRadius: 15,
              backgroundColor: palette.primary,
            }}
          />
          <View
            style={{
              flex: 1,
              height: 48,
              borderRadius: 15,
              backgroundColor: palette.secondary,
            }}
          />
        </View>
        <Text style={{ color: colors.text, fontWeight: "700", marginTop: 12 }}>
          Your personal colour story
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 17, fontWeight: "800", marginBottom: 6 },
  choice: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  swatches: { flexDirection: "row", flexWrap: "wrap", gap: 13 },
  swatch: {
    width: 43,
    height: 43,
    borderRadius: 15,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  preview: { borderWidth: 1, borderRadius: 22, padding: 17 },
});
