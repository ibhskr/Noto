import React from "react";
import { View, ViewProps, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { useAppTheme } from "../theme/ThemeContext";

export function GlassCard({ children, style, ...props }: ViewProps) {
  const { colors, isDark } = useAppTheme();
  return (
    <View {...props} style={[styles.shell, { borderColor: colors.border }, style]}>
      <BlurView intensity={isDark ? 22 : 38} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
      <View style={[styles.tint, { backgroundColor: colors.surface }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { overflow: "hidden", borderWidth: 1, borderRadius: 24 },
  tint: { ...StyleSheet.absoluteFillObject },
  content: { padding: 16 },
});
