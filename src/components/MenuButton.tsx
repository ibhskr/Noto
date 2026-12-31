import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { Pressable } from "react-native";
import { useAppTheme } from "../theme/ThemeContext";

export function MenuButton() {
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      hitSlop={10}
      style={({ pressed }) => ({
        width: 46,
        height: 46,
        borderRadius: 23,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.glassEdge,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Ionicons name="menu" size={24} color={colors.text} />
    </Pressable>
  );
}
