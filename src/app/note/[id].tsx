import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { Text, TextInput } from "../../components/AppText";
import { GlassCard } from "../../components/GlassCard";
import { noteColors } from "../../theme/noteColors";
import { useAppTheme } from "../../theme/ThemeContext";

type Note = {
  id: number;
  title: string;
  content: string;
  pinned: number;
  color: string;
};
type Task = { id: number; note_id: number; title: string; completed: number };

export default function NoteEditor() {
  const { id } = useLocalSearchParams<{ id: string; isNew?: string }>();
  const noteId = Number(id);
  const db = useSQLiteContext();
  const router = useRouter();
  const { colors, palette } = useAppTheme();
  const [note, setNote] = useState<Note | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const load = useCallback(async () => {
    if (!noteId) return;
    const found = await db.getFirstAsync<Note>(
      "SELECT * FROM notes WHERE id = ?",
      noteId,
    );
    if (found) setNote(found);
    const list = await db.getAllAsync<Task>(
      "SELECT * FROM tasks WHERE note_id = ? ORDER BY position, id",
      noteId,
    );
    setTasks(list);
  }, [db, noteId]);

  // Drawer screens stay mounted, so reset state whenever a different note opens.
  useEffect(() => {
    setNote(null);
    setTasks([]);
    setNewTask("");
    setEditingId(null);
  }, [noteId]);

  // Load on focus; on blur, delete the note if it was left completely empty.
  // (beforeRemove never fires for drawer screens, so blur is the right hook.)
  useFocusEffect(
    useCallback(() => {
      void load();
      return () => {
        void db.runAsync(
          `DELETE FROM notes
           WHERE id = ?
           AND TRIM(title) = ''
           AND TRIM(content) = ''
           AND NOT EXISTS (SELECT 1 FROM tasks WHERE tasks.note_id = notes.id)`,
          noteId,
        );
      };
    }, [db, noteId, load]),
  );

  const saveNote = async (field: "title" | "content", value: string) => {
    setNote((prev) => (prev ? { ...prev, [field]: value } : prev));
    await db.runAsync(
      `UPDATE notes SET ${field} = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      value,
      noteId,
    );
  };

  const addTask = async () => {
    const title = newTask.trim();
    if (!title) return;
    await db.runAsync(
      "INSERT INTO tasks (note_id, title, position) VALUES (?, ?, ?)",
      noteId,
      title,
      tasks.length,
    );
    setNewTask("");
    await load();
  };

  const toggleTask = async (task: Task) => {
    await db.runAsync(
      "UPDATE tasks SET completed = ? WHERE id = ?",
      task.completed ? 0 : 1,
      task.id,
    );
    await load();
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.title);
  };

  const commitEdit = async () => {
    if (editingId === null) return;
    const value = editText.trim();
    const taskId = editingId;
    setEditingId(null);
    if (value) {
      await db.runAsync(
        "UPDATE tasks SET title = ? WHERE id = ?",
        value,
        taskId,
      );
      await load();
    }
  };

  const deleteTask = async (task: Task) => {
    await db.runAsync("DELETE FROM tasks WHERE id = ?", task.id);
    await load();
  };

  const saveColor = async (color: string) => {
    setNote((prev) => (prev ? { ...prev, color } : prev));
    await db.runAsync("UPDATE notes SET color = ? WHERE id = ?", color, noteId);
  };

  const togglePin = async () => {
    if (!note) return;
    const pinned = note.pinned ? 0 : 1;
    setNote({ ...note, pinned });
    await db.runAsync(
      "UPDATE notes SET pinned = ? WHERE id = ?",
      pinned,
      noteId,
    );
  };

  const deleteNote = () => {
    Alert.alert("Delete this note?", "This also deletes its tasks.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await db.runAsync("DELETE FROM tasks WHERE note_id = ?", noteId);
          await db.runAsync("DELETE FROM notes WHERE id = ?", noteId);
          if (router.canGoBack()) router.back();
          else router.replace("/");
        },
      },
    ]);
  };

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const completed = tasks.filter((t) => t.completed).length;
  if (!note)
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]} />
    );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      {/* The whole page takes a hint of the note's colour */}
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: "#000000", opacity: 0.75 },
        ]}
      />
      <View style={styles.topbar}>
        <Pressable
          onPress={goBack}
          style={[
            styles.topButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "700" }}>
          NOTE · {tasks.length} {tasks.length === 1 ? "TASK" : "TASKS"}
        </Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Pressable
            onPress={togglePin}
            style={[
              styles.topButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name={note.pinned ? "pin" : "pin-outline"}
              size={20}
              color={note.pinned ? palette.primary : colors.text}
            />
          </Pressable>
          <Pressable
            onPress={deleteNote}
            style={[
              styles.topButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="trash-outline" size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 14 }}
      >
        <View style={styles.colorRow}>
          {noteColors.map((c) => {
            const active = note.color === c;
            return (
              <Pressable
                key={c}
                onPress={() => void saveColor(c)}
                hitSlop={4}
                style={[
                  styles.colorDot,
                  {
                    backgroundColor: c,
                    borderColor: active ? palette.primary : colors.border,
                    borderWidth: active ? 2.5 : 1,
                  },
                ]}
              >
                {active && (
                  <Ionicons name="checkmark" size={16} color="#45364B" />
                )}
              </Pressable>
            );
          })}
        </View>
        <TextInput
          value={note.title}
          onChangeText={(value) => void saveNote("title", value)}
          placeholder="Give this note a title..."
          placeholderTextColor={colors.muted}
          multiline
          style={[styles.title, { color: colors.text }]}
        />
        <TextInput
          value={note.content}
          onChangeText={(value) => void saveNote("content", value)}
          placeholder="Write something worth remembering..."
          placeholderTextColor={colors.muted}
          multiline
          textAlignVertical="top"
          style={[
            styles.content,
            { color: colors.text, borderBottomColor: colors.border },
          ]}
        />

        <View style={styles.taskHeading}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Little steps
            </Text>
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>
              {completed} of {tasks.length} completed
            </Text>
          </View>
          <Text style={{ color: palette.primary, fontWeight: "800" }}>
            {tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%
          </Text>
        </View>
        <View
          style={{
            height: 7,
            borderRadius: 8,
            backgroundColor: colors.surfaceAlt,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <View
            style={{
              height: 7,
              width: `${tasks.length ? (completed / tasks.length) * 100 : 0}%`,
              backgroundColor: palette.primary,
              borderRadius: 8,
            }}
          />
        </View>

        <View style={{ gap: 9 }}>
          {tasks.length === 0 && (
            <Text
              style={{ color: colors.muted, fontSize: 13, paddingVertical: 15 }}
            >
              No tasks yet. Add a small step below.
            </Text>
          )}
          {tasks.map((item) => (
            <GlassCard key={item.id} style={{ borderRadius: 17 }}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 11 }}
              >
                <Pressable
                  onPress={() => void toggleTask(item)}
                  style={{
                    width: 23,
                    height: 23,
                    borderRadius: 8,
                    borderWidth: 1.5,
                    borderColor: item.completed
                      ? palette.primary
                      : colors.muted,
                    backgroundColor: item.completed
                      ? palette.primary
                      : "transparent",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.completed ? (
                    <Ionicons name="checkmark" size={15} color="#fff" />
                  ) : null}
                </Pressable>
                {editingId === item.id ? (
                  <TextInput
                    value={editText}
                    onChangeText={setEditText}
                    onSubmitEditing={() => void commitEdit()}
                    onBlur={() => void commitEdit()}
                    autoFocus
                    returnKeyType="done"
                    style={{
                      flex: 1,
                      color: colors.text,
                      fontSize: 14,
                      padding: 0,
                    }}
                  />
                ) : (
                  <Pressable
                    onPress={() => startEdit(item)}
                    style={{ flex: 1 }}
                  >
                    <Text
                      style={{
                        color: item.completed ? colors.muted : colors.text,
                        textDecorationLine: item.completed
                          ? "line-through"
                          : "none",
                        fontSize: 14,
                      }}
                    >
                      {item.title}
                    </Text>
                  </Pressable>
                )}
                <Pressable onPress={() => void deleteTask(item)} hitSlop={8}>
                  <Ionicons name="close" size={20} color={colors.muted} />
                </Pressable>
              </View>
            </GlassCard>
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.addTask,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <TextInput
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
          placeholder="Add a task..."
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, paddingVertical: 12 }}
        />
        <Pressable
          onPress={addTask}
          style={[styles.addButton, { backgroundColor: palette.primary }]}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingTop: 56 },
  topbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  topButton: {
    height: 42,
    minWidth: 42,
    paddingHorizontal: 10,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  colorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  colorDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -0.8,
    marginBottom: 14,
    minHeight: 45,
  },
  content: {
    fontSize: 15,
    lineHeight: 24,
    minHeight: 100,
    paddingBottom: 18,
    borderBottomWidth: 1,
    marginBottom: 22,
  },
  taskHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 19, fontWeight: "800" },
  addTask: {
    borderWidth: 1,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 15,
    paddingRight: 7,
    marginBottom: 22,
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
});
