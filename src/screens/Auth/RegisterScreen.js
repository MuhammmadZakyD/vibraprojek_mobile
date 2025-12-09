import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import TextInputField from "../../components/TextInputField";
import PrimaryButton from "../../components/PrimaryButton";

export default function RegisterScreen() {
  const navigation = useNavigation();

  // state untuk tiap input
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = async () => {
    if (!name || !username || !email || !password || !confirm) {
      Alert.alert("Error", "Semua field harus diisi");
      return;
    }

    if (password !== confirm) {
      Alert.alert("Error", "Password dan konfirmasi harus sama");
      return;
    }

    try {
      const response = await fetch("http://192.168.1.11:3000/api/register", {
        // Ganti dengan IP laptop kamu
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          username,
          email,
          password, // Tidak perlu hash password di frontend
        }),
      });

      const result = await response.json();

      if (!result.success) {
        Alert.alert("Error", result.message);
        return;
      }

      Alert.alert("Sukses", "Registrasi berhasil!", [
        { text: "OK", onPress: () => navigation.replace("Login") },
      ]);
    } catch (error) {
      Alert.alert("Error", "Gagal terhubung ke server");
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

      {/* Form register */}
      <View style={styles.form}>
        <TextInputField
          label="Nama"
          placeholder="nama lengkap"
          value={name}
          onChangeText={setName}
        />
        <TextInputField
          label="Username"
          placeholder="username"
          value={username}
          onChangeText={setUsername}
        />
        <TextInputField
          label="Email"
          placeholder="email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInputField
          label="Password"
          placeholder="password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInputField
          label="Konfirmasi Password"
          placeholder="ulangi password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
        />

        {/* Tombol register */}
        <PrimaryButton title="Register" onPress={handleRegister} />

        {/* Link ke login */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={styles.switchContainer}
        >
          <Text style={styles.switchText}>
            Sudah punya akun? <Text style={styles.switchHighlight}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", paddingHorizontal: 24 },
  logoContainer: { alignItems: "center", marginTop: 40, marginBottom: 20 },
  logo: { width: 120, height: 120 },
  form: {},
  switchContainer: { marginTop: 16, alignItems: "center" },
  switchText: { color: "#6B7280" },
  switchHighlight: { color: "#12B981", fontWeight: "600" },
});
