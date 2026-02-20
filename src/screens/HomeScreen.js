import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

const tutorials = [
  { id: 1, title: "Pengenalan React Native", emoji: "📱", completed: true },
  { id: 2, title: "Struktur Project", emoji: "📁", completed: true },
  { id: 3, title: "Komponen Dasar", emoji: "🧩", completed: true },
  { id: 4, title: "Styling", emoji: "🎨", completed: true },
  { id: 5, title: "State dan Props", emoji: "⚙️", completed: true },
  { id: 6, title: "List dan ScrollView", emoji: "📜", completed: true },
  { id: 7, title: "Input Pengguna", emoji: "⌨️", completed: true },
  { id: 8, title: "Navigasi", emoji: "🗺️", completed: true },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Modul Praktikum React Native</Text>
        <Text style={styles.subtitle}>Selesaikan semua tutorial untuk menjadi expert!</Text>
      </View>

      <View style={styles.tutorialList}>
        {tutorials.map((tutorial) => (
          <TouchableOpacity key={tutorial.id} style={[styles.tutorialCard, tutorial.completed && styles.tutorialCardDone]} onPress={() => navigation.navigate("Detail", { tutorial })}>
            <Text style={styles.emoji}>{tutorial.emoji}</Text>
            <View style={styles.tutorialContent}>
              <Text style={styles.tutorialTitle}>{tutorial.title}</Text>
              <Text style={styles.tutorialStatus}>{tutorial.completed ? "✅ Selesai" : "⏳ Belum Selesai"}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate("Profile")}>
        <Text style={styles.profileButtonText}>Lihat Profil Saya</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#3498db",
    padding: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#ecf0f1",
  },
  tutorialList: {
    padding: 16,
  },
  tutorialCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tutorialCardDone: {
    backgroundColor: "#e8f8f5",
  },
  emoji: {
    fontSize: 28,
    marginRight: 16,
  },
  tutorialContent: {
    flex: 1,
  },
  tutorialTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
  },
  tutorialStatus: {
    fontSize: 12,
    color: "#7f8c8d",
    marginTop: 4,
  },
  arrow: {
    fontSize: 20,
    color: "#3498db",
    fontWeight: "bold",
  },
  profileButton: {
    backgroundColor: "#3498db",
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  profileButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
