import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function RoleSelectionScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>IQRA University</Text>
        <Text style={styles.headerSubtitle}>Final Year Project 2026</Text>
      </View>

      {/* Center Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📷</Text>
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcome}>Welcome to E-Voting</Text>
      <Text style={styles.subText}>
        Choose your login method to access the voting system
      </Text>

      {/* Admin Login Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#007bff" }]}
        onPress={() => navigation.navigate("LoginScreen", { role: "admin" })}
      >
        <Text style={styles.buttonText}>🔑 Admin Login</Text>
        <Text style={styles.buttonSubText}>Management</Text>
      </TouchableOpacity>

      {/* Voter Login Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#28a745" }]}
        onPress={() => navigation.navigate("LoginScreen", { role: "voter" })}
      >
        <Text style={styles.buttonText}>🗳 Voter Login</Text>
        <Text style={styles.buttonSubText}>Cast your vote</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, alignItems: "center" },
  header: { alignItems: "center", marginTop: 30 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#0a84ff" },
  headerSubtitle: { fontSize: 14, color: "#666" },

  iconContainer: {
    marginVertical: 30,
    backgroundColor: "#e6f0ff",
    borderRadius: 100,
    width: 90,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: { fontSize: 40 },

  welcome: { fontSize: 20, fontWeight: "bold", color: "#333", textAlign: "center" },
  subText: { fontSize: 14, color: "#555", textAlign: "center", marginBottom: 20 },

  button: {
    width: "90%",
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    alignItems: "center",
    elevation: 2,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  buttonSubText: { color: "#f1f1f1", fontSize: 12 },
});
