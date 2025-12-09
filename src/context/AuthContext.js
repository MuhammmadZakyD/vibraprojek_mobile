// src/context/AuthContext.js
import React, { createContext, useContext, useState } from "react";

// bikin context kosong
const AuthContext = createContext();

// provider: pembungkus aplikasi yang menyimpan data user
export function AuthProvider({ children }) {
  // list user yang sudah register (sementara disimpan di memory)
  const [users, setUsers] = useState([]);
  // user yang sedang login
  const [currentUser, setCurrentUser] = useState(null);

  // fungsi register
  const register = ({ name, username, email, password }) => {
    // cek apakah email / username sudah dipakai
    const exists = users.find(
      (u) => u.email === email || u.username === username
    );

    if (exists) {
      // kalau sudah ada, kita balikin false sebagai tanda gagal
      return { success: false, message: "Email atau username sudah dipakai" };
    }

    const newUser = { id: Date.now(), name, username, email, password };
    setUsers((prev) => [...prev, newUser]);

    return { success: true };
  };

  // fungsi login dengan username ATAU email
  const login = ({ identifier, password }) => {
    const user = users.find(
      (u) =>
        (u.username === identifier || u.email === identifier) &&
        u.password === password
    );

    if (!user) {
      return { success: false, message: "Username/email atau password salah" };
    }

    setCurrentUser(user);
    return { success: true, user };
  };

  const value = {
    users,
    currentUser,
    register,
    login,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// hook kecil biar gampang pakai context
export function useAuth() {
  return useContext(AuthContext);
}
