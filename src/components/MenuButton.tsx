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
      style={{ alignSelf: "flex-start", marginBottom: 14 }}
    >
      <Ionicons name="menu" size={28} color={colors.text} />
    </Pressable>
  );
}
