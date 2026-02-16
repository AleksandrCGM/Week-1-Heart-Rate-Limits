import { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [ageText, setAgeText] = useState<string>("");

  const ageNumber = useMemo(() => {
    const normalized = ageText.replace(",", ".").trim();
    const n = Number(normalized);
    return Number.isFinite(n) ? n : NaN;
  }, [ageText]);

  const { lower, upper } = useMemo(() => {
    if (!Number.isFinite(ageNumber)) return { lower: 0, upper: 0 };

    const maxHr = 220 - ageNumber;
    return {
      lower: maxHr * 0.65,
      upper: maxHr * 0.85,
    };
  }, [ageNumber]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>

      <Text style={styles.label}>Enter your age:</Text>

      <TextInput
        style={styles.input}
        value={ageText}
        onChangeText={setAgeText}
        keyboardType="number-pad"
        placeholder="20"
      />

      <Text style={styles.result}>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text style={styles.result}>Upper limit: {upper.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 70,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 30,
    fontWeight: "600",
    marginBottom: 25,
    color: "#111",
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: "#111",
  },
  input: {
    width: 110,
    height: 48,
    borderWidth: 1,
    borderColor: "#bdbdbd",
    borderRadius: 4,
    paddingHorizontal: 12,
    fontSize: 18,
    marginBottom: 18,
    color: "#111",
  },
  result: {
    fontSize: 16,
    marginBottom: 6,
    color: "#111",
  },
});

