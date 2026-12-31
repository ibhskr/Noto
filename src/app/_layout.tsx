import { Ionicons } from "@expo/vector-icons";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { usePathname, useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { SQLiteProvider } from "expo-sqlite";
import { Pressable, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Text } from "../components/AppText";
import { ScreenBackground } from "../components/ScreenBackground";
import { initializeDatabase } from "../db/database";
import { ThemeProvider, useAppTheme } from "../theme/ThemeContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const menuItems: { label: string; route: string; icon: IconName }[] = [
  { label: "All Notes", route: "/", icon: "document-text-outline" },
  { label: "My Tasks", route: "/tasks", icon: "checkbox-outline" },
  { label: "Pinned Notes", route: "/pinned", icon: "pin-outline" },
  { label: "About", route: "/about", icon: "information-circle-outline" },
];

function CustomDrawerContent() {
  const router = useRouter();
  const pathname = usePathname();
  const { colors } = useAppTheme();

  const itemStyle = (active: boolean) => ({
    flexDirection: "row" as const,
    alignItems: "center" as const,
    padding: 15,
    borderRadius: 16,
    gap: 14,
    backgroundColor: active ? colors.surfaceAlt : "transparent",
  });

  return (
    <DrawerContentScrollView
      contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}
    >
      <View style={{ paddingVertical: 28 }}>
        <Text style={{ fontSize: 28, fontWeight: "800", color: colors.text }}>
          Noto
        </Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>
          Your thoughts, beautifully organized.
        </Text>
      </View>

      <View style={{ gap: 8 }}>
        {menuItems.map((item) => {
          const active = pathname === item.route;
          return (
            <Pressable
              key={item.route}
              onPress={() => router.replace(item.route as any)}
              style={itemStyle(active)}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={active ? colors.primary : colors.text}
              />
              <Text
                style={{ fontSize: 15, fontWeight: "600", color: colors.text }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ marginTop: "auto", paddingVertical: 20 }}>
        <Pressable
          onPress={() => router.push("/settings")}
          style={itemStyle(pathname === "/settings")}
        >
          <Ionicons
            name="color-palette-outline"
            size={22}
            color={pathname === "/settings" ? colors.primary : colors.text}
          />
          <Text style={{ fontSize: 15, fontWeight: "600", color: colors.text }}>
            Appearance
          </Text>
        </Pressable>
      </View>
    </DrawerContentScrollView>
  );
}

function AppNavigator() {
  const { colors } = useAppTheme();

  return (
    <Drawer
      drawerContent={() => <CustomDrawerContent />}
      backBehavior="history"
      screenLayout={({ children }) => (
        <ScreenBackground>{children}</ScreenBackground>
      )}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerStyle: { backgroundColor: colors.page, width: 292 },
        sceneStyle: { backgroundColor: colors.page },
        overlayColor: "rgba(20, 18, 35, 0.22)",
        swipeEdgeWidth: 70,
      }}
    >
      <Drawer.Screen
        name="index"
        options={{ title: "All notes", drawerLabel: "All notes" }}
      />
      <Drawer.Screen
        name="tasks"
        options={{ title: "My tasks", drawerLabel: "My tasks" }}
      />
      <Drawer.Screen
        name="pinned"
        options={{ title: "Pinned notes", drawerLabel: "Pinned notes" }}
      />
      <Drawer.Screen
        name="about"
        options={{ title: "About", drawerLabel: "About" }}
      />
      <Drawer.Screen
        name="settings"
        options={{ title: "Appearance", drawerLabel: "Appearance" }}
      />
      <Drawer.Screen
        name="note/[id]"
        options={{
          drawerItemStyle: { display: "none" },
          title: "Note",
          swipeEnabled: false,
        }}
      />
    </Drawer>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SQLiteProvider databaseName="noto.db" onInit={initializeDatabase}>
        <ThemeProvider>
          <AppNavigator />
        </ThemeProvider>
      </SQLiteProvider>
    </GestureHandlerRootView>
  );
}
