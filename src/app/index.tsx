import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { FlatList, Pressable, StatusBar, StyleSheet, View } from "react-native";
import { Text, TextInput } from "../components/AppText";
import { GlassCard } from "../components/GlassCard";
import { MenuButton } from "../components/MenuButton";
import { useExitOnBack } from "../components/useExitOnBack";
import { noteColors } from "../theme/noteColors";
import { useAppTheme } from "../theme/ThemeContext";

type Note = {
  id: number;
  title: string;
  content: string;
  color: string;
  pinned: number;
  updated_at: string;
  task_count: number;
  done_count: number;
};

const SPACER_ID = -1;

export default function HomeScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors, palette, isDark } = useAppTheme();
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  useExitOnBack();

  const load = useCallback(async () => {
    const rows = await db.getAllAsync<Note>(`
      SELECT n.*, COUNT(t.id) AS task_count,
      SUM(CASE WHEN t.completed = 1 THEN 1 ELSE 0 END) AS done_count
      FROM notes n LEFT JOIN tasks t ON t.note_id = n.id
      GROUP BY n.id ORDER BY n.pinned DESC, n.updated_at DESC
    `);
    setNotes(rows);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const createNote = async () => {
    const color = noteColors[Math.floor(Math.random() * noteColors.length)];
    const result = await db.runAsync(
      "INSERT INTO notes (title, content, color, pinned) VALUES (?, ?, ?, ?)",
      "",
      "",
      color,
      0,
    );
    router.push({
      pathname: "/note/[id]",
      params: { id: String(result.lastInsertRowId), isNew: "true" },
    });
  };

  const filtered = notes.filter((n) =>
    `${n.title} ${n.content}`.toLowerCase().includes(search.toLowerCase()),
  );
  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);

  const data: Note[] = [...pinned, ...others];
  if (data.length % 2 === 1) data.push({ id: SPACER_ID } as Note);

  const renderNote = ({ item }: { item: Note }) => {
    if (item.id === SPACER_ID) return <View style={{ flex: 1 }} />;
    return (
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/note/[id]",
            params: { id: String(item.id) },
          })
        }
        style={{ flex: 1 }}
      >
        <GlassCard tint={item.color} style={{ minHeight: 172 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 13,
              borderColor: "#c7dc05da",
              // borderWidth: 1,
            }}
          >
            <View
              style={{
                height: 5,
                width: 34,
                borderRadius: 9,
                borderBlockColor: colors.secondary,
                backgroundColor: item.color,
              }}
            />
            <Text style={{ color: colors.muted, fontSize: 10 }}>
              {" "}
              {new Date(item.updated_at.replace(" ", "T") + "Z").toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </Text>
          </View>
          <Text
            numberOfLines={2}
            style={[styles.noteTitle, { color: colors.text }]}
          >
            {item.title || "Untitled note"}
          </Text>
          <Text
            numberOfLines={3}
            style={[styles.preview, { color: colors.muted }]}
          >
            {item.content || "A fresh page for your ideas..."}
          </Text>
          {item.task_count > 0 && (
            <View style={{ marginTop: 14 }}>
              <View
                style={{
                  height: 5,
                  borderRadius: 8,
                  backgroundColor: colors.surfaceAlt,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    height: 5,
                    width: `${((item.done_count || 0) / item.task_count) * 100}%`,
                    backgroundColor: palette.primary,
                  }}
                />
              </View>
              <Text style={{ color: colors.muted, fontSize: 11, marginTop: 6 }}>
                {item.done_count || 0}/{item.task_count} tasks done
              </Text>
            </View>
          )}
          {!!item.pinned && (
            <View style={{ position: "absolute", right: 15, bottom: 15 }}>
              <Ionicons name="pin" size={15} color={palette.primary} />
            </View>
          )}
        </GlassCard>
      </Pressable>
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={styles.header}>
        <View>
          <Text style={[styles.eyebrow, { color: colors.muted }]}>
            {new Date()
              .toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })
              .toUpperCase()}
          </Text>
          <Text style={[styles.heading, { color: colors.text }]}>Notes</Text>
        </View>
        <MenuButton />
        {/* <Pressable
          onPress={() => router.push("/settings")}
          style={[
            styles.avatar,
            { borderColor: colors.border, backgroundColor: colors.surface },
          ]}
        >
          <Ionicons
            name="color-palette-outline"
            size={22}
            color={colors.text}
          />
        </Pressable> */}
      </View>
      <View
        style={[
          styles.search,
          { backgroundColor: colors.surface, borderColor: colors.glassEdge },
        ]}
      >
        <Ionicons
          name="search"
          size={18}
          color={colors.muted}
          style={{ marginRight: 10 }}
        />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search your notes..."
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, paddingVertical: 13 }}
        />
        {!!search && (
          <Pressable onPress={() => setSearch("")} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        )}
      </View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Your notes
        </Text>
        <Text style={{ color: colors.muted, fontSize: 12 }}>
          {filtered.length} {filtered.length === 1 ? "note" : "notes"}
        </Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 110 }}
        keyboardShouldPersistTaps="handled"
        renderItem={renderNote}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingTop: 55 }}>
            <Ionicons
              name="document-text-outline"
              size={52}
              color={colors.muted}
            />
            <Text
              style={{
                color: colors.text,
                fontWeight: "700",
                fontSize: 17,
                marginTop: 12,
              }}
            >
              Nothing here yet
            </Text>
            <Text style={{ color: colors.muted, marginTop: 5 }}>
              Create your first note and let it grow.
            </Text>
          </View>
        }
      />
      <Pressable
        onPress={createNote}
        style={[styles.fab, { backgroundColor: palette.primary }]}
      >
        <Ionicons name="add" size={26} color="#fff" />
        <Text style={{ color: "#fff", fontWeight: "700", marginLeft: 6 }}>
          New note
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingTop: 58 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 4,
  },
  heading: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: "800",
    letterSpacing: -1.2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    borderWidth: 1,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 19, fontWeight: "800" },
  noteTitle: { fontSize: 15, fontWeight: "800", marginBottom: 7 },
  preview: { fontSize: 12, lineHeight: 18 },
  fab: {
    position: "absolute",
    bottom: 28,
    alignSelf: "center",
    borderRadius: 30,
    paddingHorizontal: 28,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 8,
  },
});
