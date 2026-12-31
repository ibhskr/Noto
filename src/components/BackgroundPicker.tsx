import * as ImagePicker from "expo-image-picker";
import { Alert, Image, Pressable, View } from "react-native";
import { useAppTheme } from "../theme/ThemeContext";
import { Text } from "./AppText";
import { GlassCard } from "./GlassCard";

export function BackgroundPicker() {
  const {
    colors,
    palette,
    backgroundImage,
    backgroundSource,
    setBackgroundImage,
    imageOpacity,
    setImageOpacity,
  } = useAppTheme();

  const choose = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.8,
      });
      if (!result.canceled) await setBackgroundImage(result.assets[0].uri);
    } catch (error) {
      console.warn(error);
      Alert.alert("Could not set the image", "Please try another photo.");
    }
  };

  return (
    <GlassCard style={{ marginBottom: 17 }}>
      <Text style={{ color: colors.text, fontSize: 17, fontWeight: "800" }}>
        Background image
      </Text>
      <Text style={{ color: colors.muted, fontSize: 12, marginVertical: 8 }}>
        Pick a photo from your gallery.
      </Text>
      <Image
        source={backgroundSource}
        style={{
          width: "100%",
          height: 140,
          borderRadius: 16,
          marginBottom: 12,
          opacity: imageOpacity / 100,
        }}
      />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <Text style={{ color: colors.text, fontWeight: "700" }}>
          Opacity: {imageOpacity}%
        </Text>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {[-10, 10].map((step) => (
            <Pressable
              key={step}
              onPress={() => setImageOpacity(imageOpacity + step)}
              accessibilityLabel={
                step < 0 ? "Decrease opacity" : "Increase opacity"
              }
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.surfaceAlt,
              }}
            >
              <Text
                style={{ color: colors.text, fontSize: 22, fontWeight: "700" }}
              >
                {step < 0 ? "−" : "+"}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Pressable
          onPress={choose}
          style={{
            backgroundColor: palette.primary,
            borderRadius: 14,
            padding: 13,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Choose photo</Text>
        </Pressable>
        {backgroundImage && (
          <Pressable
            onPress={() => void setBackgroundImage(null).catch(console.warn)}
            style={{ padding: 13 }}
          >
            <Text style={{ color: colors.text, fontWeight: "700" }}>Use default</Text>
          </Pressable>
        )}
      </View>
    </GlassCard>
  );
}
