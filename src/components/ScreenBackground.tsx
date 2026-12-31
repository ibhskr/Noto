import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useAppTheme } from "../theme/ThemeContext";

// Painted behind every screen: the page colour, then the photo on top of it.
export function ScreenBackground({ children }: { children: React.ReactNode }) {
  const { colors, backgroundSource, imageOpacity } = useAppTheme();

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <Image
        source={backgroundSource}
        style={[
          StyleSheet.absoluteFill,
          { width: "100%", height: "100%", opacity: imageOpacity / 100 },
        ]}
        resizeMode="cover"
      />
      {children}
    </View>
  );
}
