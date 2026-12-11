import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";
import { SKILLS, Skill, StudyLog } from "../types/StudyLog";

export default function StudyLogScreen() {
  const [logs, setLogs] = useState<StudyLog[]>([]);
  const [skill, setSkill] = useState<Skill>("Listening");
  const [minutes, setMinutes] = useState("");
  const [note, setNote] = useState("");

  const addLog = () => {
    const m = parseInt(minutes, 10);
    if (isNaN(m) || m <= 0) return;

    const newLog: StudyLog = {
      id: Date.now(),
      skill,
      minutes: m,
      date: new Date().toISOString().slice(0, 10),
      note: note.trim(),
    };
    setLogs([newLog, ...logs]);
    setMinutes("");
    setNote("");
  };

  const deleteLog = (id: number) => {
    setLogs(logs.filter((l) => l.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Study Log</Text>

      <View style={styles.chipRow}>
        {SKILLS.map((s) => (
          <Pressable
            key={s}
            onPress={() => setSkill(s)}
            style={[styles.chip, skill === s && styles.chipSelected]}
          >
            <Text style={skill === s && styles.chipTextSelected}>{s}</Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Minutes"
        keyboardType="numeric"
        value={minutes}
        onChangeText={(t) => setMinutes(t.replace(/[^0-9]/g, ""))}
      />
      <TextInput
        style={styles.input}
        placeholder="Note (optional)"
        value={note}
        onChangeText={setNote}
      />

      <Pressable style={styles.button} onPress={addLog}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>

      <Text style={[styles.title, { marginTop: 24 }]}>History</Text>

      {logs.length === 0 ? (
        <Text>No logs yet. Add your first study session!</Text>
      ) : (
        <FlatList
          data={logs}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  {item.skill} - {item.minutes} min
                </Text>
                <Text>{item.date}</Text>
                {item.note !== "" && <Text>{item.note}</Text>}
              </View>
              <Pressable onPress={() => deleteLog(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 8 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  chip: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipSelected: { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
  chipTextSelected: { color: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: 8,
  },
  cardTitle: { fontWeight: "600", fontSize: 16 },
  delete: { color: "#dc2626" },
});