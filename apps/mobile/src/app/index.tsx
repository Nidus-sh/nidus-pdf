import { APP_NAME } from "@nidus-pdf/shared";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.subtitle}>
        View, annotate, redact, and sign PDFs across the Nidus suite.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#09090b",
    padding: 24,
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "600",
  },
  subtitle: {
    color: "#a1a1aa",
    fontSize: 15,
    marginTop: 8,
    textAlign: "center",
  },
});
