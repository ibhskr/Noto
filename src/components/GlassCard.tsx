import { BlurView } from "expo-blur";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { useAppTheme } from "../theme/ThemeContext";

type Props = ViewProps & {
  // Optional note colour, filled lightly into the card
  tint?: string;
};

export function GlassCard({ children, style, tint, ...props }: Props) {
  const { colors, isDark } = useAppTheme();
  // True only on iPhones with Apple's real Liquid Glass (iOS 26+)
  const liquid = isLiquidGlassAvailable();

  return (
    <View
      {...props}
      style={[
        styles.shell,
        !liquid && { borderWidth: 1, borderColor: colors.glassEdge },
        style,
      ]}
    >
      {liquid ? (
        <GlassView
          style={StyleSheet.absoluteFill}
          glassEffectStyle="regular"
          colorScheme={isDark ? "dark" : "light"}
        />
      ) : (
        <>
          <BlurView
            intensity={40}
            tint={isDark ? "dark" : "light"}
            style={StyleSheet.absoluteFill}
          />
          <View
            style={[StyleSheet.absoluteFill, { backgroundColor: colors.surface }]}
          />
        </>
      )}
      {tint ? (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: tint, opacity: isDark ? 0.24 : 0.22 },
          ]}
        />
      ) : null}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { overflow: "hidden", borderRadius: 26 },
  content: { padding: 16 },
});
