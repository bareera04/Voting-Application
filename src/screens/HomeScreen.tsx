import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to E-Voting System</Text>
      <Text style={styles.subHeading}>You are successfully logged in ✅</Text>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  heading: { fontSize: 26, fontWeight: "bold", color: "#0056A6", marginBottom: 10 },
  subHeading: { fontSize: 18, color: "#333", marginBottom: 30 },
  logoutButton: {
    backgroundColor: "#0056A6",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  logoutButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
