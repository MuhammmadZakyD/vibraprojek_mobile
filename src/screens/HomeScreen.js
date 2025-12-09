import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState("Semua"); // Menyimpan tab aktif

  // Fungsi untuk mengubah tab yang dipilih
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
  };

  return (
    <View style={styles.container}>
      {/* Header dengan Foto Profil */}
      <View style={styles.profileContainer}>
        <Image
          source={require("../../assets/logo.png")}
          style={styles.profileImage}
        />
        <Text style={styles.username}>Muhammad Zaky Drajat</Text>
      </View>

      {/* Kategori Tabs */}
      <View style={styles.tabContainer}>
        {["Semua", "Musik", "Video", "Foto"].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => handleTabChange(tab)}>
            <Text style={[styles.tab, activeTab === tab && styles.activeTab]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Konten Playlist atau Video */}
      <ScrollView style={styles.content}>
        {/* Konten akan berubah sesuai tab aktif */}
        {activeTab === "Semua" && (
          <>
            <Image
              source={{ uri: "https://example.com/video-thumbnail.jpg" }} // Ganti dengan thumbnail video
              style={styles.contentImage}
            />
            <Text style={styles.contentText}>Zsa</Text>
            <Text style={styles.contentText}>Kataseye</Text>
            <Text style={styles.contentText}>Cortis</Text>
            <Text style={styles.contentText}>Justin Bieber</Text>
          </>
        )}
        {/* Tambah konten sesuai dengan tab aktif */}
        {activeTab === "Musik" && <Text>Musik Konten</Text>}
        {activeTab === "Video" && <Text>Video Konten</Text>}
        {activeTab === "Foto" && <Text>Foto Konten</Text>}
      </ScrollView>

      {/* Footer dengan Navigasi */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.footerItem}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Search")}>
          <Text style={styles.footerItem}>Cari</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Create")}>
          <Text style={styles.footerItem}>Buat</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Collection")}>
          <Text style={styles.footerItem}>Koleksi</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Inbox")}>
          <Text style={styles.footerItem}>Kotak Masuk</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E5E5E5", padding: 20 },
  profileContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  username: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  tab: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#12B981",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#12B981",
  },
  content: {
    marginBottom: 20,
  },
  contentImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  contentText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
  },
  footerItem: {
    fontSize: 16,
    color: "#12B981",
  },
});
