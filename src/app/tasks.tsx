import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { Text } from "../components/AppText";
import { GlassCard } from "../components/GlassCard";
import { useExitOnBack } from "../components/useExitOnBack";
import { useAppTheme } from "../theme/ThemeContext";

type Row = {
  id: number;
  title: string;
  completed: number;
  note_id: number;
  note_title: string;
};

export default function TasksScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors, palette } = useAppTheme();
  const [tasks, setTasks] = useState<Row[]>([]);
  useExitOnBack();

  const load = useCallback(async () => {
    setTasks(
      await db.getAllAsync<Row>(`
      SELECT t.*, n.title AS note_title FROM tasks t
      JOIN notes n ON n.id = t.note_id ORDER BY t.completed ASC, t.id DESC
    `),
    );
  }, [db]);
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const done = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? (done / tasks.length) * 100 : 0;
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
          YOUR CHECKLISTS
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
          marginBottom: 18,
        }}
      >
        My tasks
      </Text>

      {/* Fixed first card: stays in place while the list below scrolls */}
      <GlassCard style={{ marginBottom: 16 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Ionicons
              name="checkmark-done-outline"
              size={22}
              color={palette.primary}
            />
            <View>
              <Text
                style={{ color: colors.text, fontWeight: "800", fontSize: 15 }}
              >
                Progress
              </Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>
                {done} of {tasks.length} completed
              </Text>
            </View>
          </View>
          <Text
            style={{ color: palette.primary, fontWeight: "800", fontSize: 18 }}
          >
            {Math.round(pct)}%
          </Text>
        </View>
        <View
          style={{
            height: 6,
            borderRadius: 8,
            backgroundColor: colors.surfaceAlt,
            overflow: "hidden",
            marginTop: 12,
          }}
        >
          <View
            style={{
              height: 6,
              width: `${pct}%`,
              backgroundColor: palette.primary,
              borderRadius: 8,
            }}
          />
        </View>
      </GlassCard>

      <FlatList
        data={tasks}
        keyExtractor={(x) => String(x.id)}
        contentContainerStyle={{ gap: 10, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/note/[id]",
                params: { id: String(item.note_id) },
              })
            }
          >
            <GlassCard>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
              >
                <View
                  style={{
                    width: 23,
                    height: 23,
                    borderRadius: 8,
                    backgroundColor: item.completed
                      ? palette.primary
                      : "transparent",
                    borderWidth: 1.5,
                    borderColor: item.completed
                      ? palette.primary
                      : colors.muted,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.completed ? (
                    <Ionicons name="checkmark" size={15} color="#fff" />
                  ) : null}
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: item.completed ? colors.muted : colors.text,
                      textDecorationLine: item.completed
                        ? "line-through"
                        : "none",
                      fontWeight: "600",
                    }}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}
                  >
                    From: {item.note_title || "Untitled note"}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={colors.muted}
                />
              </View>
            </GlassCard>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={{ color: colors.muted }}>
            Tasks you add inside notes will appear here.
          </Text>
        }
      />
    </View>
  );
}
