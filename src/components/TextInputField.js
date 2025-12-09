// src/components/TextInputField.js

import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function TextInputField({
  label, // teks label di atas input (contoh: "Email")
  placeholder, // teks contoh di dalam input
  secureTextEntry, // true kalau ini password
  value, // nilai saat ini
  onChangeText, // fungsi yang dipanggil saat teks berubah
  keyboardType, // tipe keyboard (default, email, numeric, dll)
}) {
  return (
    <View style={styles.container}>
      {/* tampilkan label hanya kalau ada */}
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#6B7280"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: "white",
    marginBottom: 6,
    fontSize: 14,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: "white",
    backgroundColor: "#111827",
  },
});
