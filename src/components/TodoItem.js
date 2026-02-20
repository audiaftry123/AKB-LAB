import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TodoItem({ item, onToggle, onDelete }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.checkbox} onPress={() => onToggle(item.id)}>
        <Text style={styles.checkmark}>{item.completed ? "✅" : "⬜"}</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, item.completed && styles.completedTitle]}>{item.title}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.id)}>
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  checkbox: {
    marginRight: 12,
  },
  checkmark: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  date: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 18,
  },
});
