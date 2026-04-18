import {
  ParticipantVisibilityCamera,
  type VisibilityStatus,
} from "@isha/participant-visibility-native";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<VisibilityStatus | null>(null);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.header}>
        <Text style={styles.title}>Participant visibility</Text>
        <Text style={styles.label}>
          Fully in frame:{" "}
          <Text style={visible ? styles.yes : styles.no}>
            {visible ? "yes" : "no"}
          </Text>
        </Text>
        {status != null ? (
          <Text style={styles.sub}>{status.primaryMessage}</Text>
        ) : (
          <Text style={styles.subMuted}>Waiting for camera…</Text>
        )}
      </SafeAreaView>
      <ParticipantVisibilityCamera
        style={styles.camera}
        facing="front"
        onVisibilityChange={(v) => setVisible(v)}
        onStatusChange={(s) => setStatus(s)}
        messages={{
          ok: {
            primary: "All good — you are visible.",
          },
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    zIndex: 1,
  },
  title: {
    color: "#f8fafc",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  label: {
    color: "#e2e8f0",
    fontSize: 16,
  },
  yes: {
    color: "#4ade80",
    fontWeight: "700",
  },
  no: {
    color: "#fb923c",
    fontWeight: "700",
  },
  sub: {
    color: "#cbd5e1",
    fontSize: 14,
    marginTop: 6,
  },
  subMuted: {
    color: "#64748b",
    fontSize: 14,
    marginTop: 6,
  },
  camera: {
    flex: 1,
  },
});
