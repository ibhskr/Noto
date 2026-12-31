import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { Text } from "../components/AppText";
import { GlassCard } from "../components/GlassCard";
import { useAppTheme } from "../theme/ThemeContext";

type Note = { id: number; title: string; content: string; color: string };

export default function PinnedScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors, palette } = useAppTheme();
  const [notes, setNotes] = useState<Note[]>([]);

  useFocusEffect(
    useCallback(() => {
      db.getAllAsync<Note>(
        "SELECT id, title, content, color FROM notes WHERE pinned = 1 ORDER BY updated_at DESC",
      )
        .then(setNotes)
        .catch(console.warn);
    }, [db]),
  );
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
        paddingTop: 58,
      }}
    >
      {/* <MenuButton /> */}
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
            fontSize: 10,
            letterSpacing: 2,
            fontWeight: "800",
          }}
        >
          KEEP CLOSE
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
          marginBottom: 22,
        }}
      >
        Pinned notes
      </Text>
      <FlatList
        data={notes}
        keyExtractor={(n) => String(n.id)}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/note/[id]",
                params: { id: String(item.id) },
              })
            }
          >
            <GlassCard tint={item.color}>
              <View
                style={{
                  height: 5,
                  width: 34,
                  borderRadius: 9,
                  marginBottom: 10,
                  backgroundColor: item.color,
                }}
              />
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <Ionicons name="pin" size={16} color={palette.primary} />
                <Text
                  numberOfLines={1}
                  style={{
                    color: colors.text,
                    fontSize: 16,
                    fontWeight: "800",
                    flex: 1,
                  }}
                >
                  {item.title || "Untitled note"}
                </Text>
              </View>
              <Text
                numberOfLines={2}
                style={{ color: colors.muted, marginTop: 7 }}
              >
                {item.content}
              </Text>
            </GlassCard>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.muted }}>
            Pin a note from its editor and it will appear here.
          </Text>
        }
      />
    </View>
  );
}
