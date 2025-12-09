import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native"; // Import useNavigation
import TextInputField from "../../components/TextInputField";
import PrimaryButton from "../../components/PrimaryButton";

export default function LoginScreen() {
  const navigation = useNavigation(); // Inisialisasi useNavigation hook

  // identifier = username atau email
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!identifier || !password) {
      Alert.alert("Error", "Username/email dan password harus diisi");
      return;
    }

    try {
      const response = await fetch("http://192.168.1.11:3000/api/login", {
        // Ganti dengan IP laptop
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        Alert.alert("Error", result.message);
        return;
      }

      Alert.alert("Sukses", `Selamat datang, ${result.user.username}!`);

      // Setelah login berhasil, navigasi ke HomeScreen
      navigation.replace("Home"); // Ini untuk mengganti screen ke Home setelah login berhasil
    } catch (error) {
      Alert.alert("Error", "Tidak dapat terhubung ke server");
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo di atas */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Form login */}
      <View style={styles.form}>
        <TextInputField
          label="Username / Email"
          placeholder="Masukkan username atau email"
          value={identifier}
          onChangeText={setIdentifier}
        />
        <TextInputField
          label="Password"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <PrimaryButton title="Login" onPress={handleLogin} />{" "}
        {/* Tombol login */}
        {/* Link ke register */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Register")}
          style={styles.switchContainer}
        >
          <Text style={styles.switchText}>
            Belum punya akun?{" "}
            <Text style={styles.switchHighlight}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", paddingHorizontal: 24 },
  logoContainer: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 40,
  },
  logo: { width: 120, height: 120 },
  form: {},
  switchContainer: { marginTop: 16, alignItems: "center" },
  switchText: { color: "#6B7280" },
  switchHighlight: { color: "#12B981", fontWeight: "600" },
});
