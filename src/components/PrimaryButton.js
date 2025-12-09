// src/components/PrimaryButton.js

import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

// warna hijau brand kamu (boleh disesuaikan)
const GREEN = "#12B981";

export default function PrimaryButton({ title, onPress, style, textStyle }) {
  return (
    <TouchableOpacity
      // gabung style default + style tambahan dari props
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.8} // sedikit transparan saat ditekan
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: GREEN,
    paddingVertical: 14,
    borderRadius: 999, // bulat (seperti pil)
    alignItems: "center",
  },
  text: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
