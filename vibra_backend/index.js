// index.js
// Backend sederhana untuk register & login

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000; // server jalan di http://localhost:3000

// Middleware: supaya server bisa baca JSON dan mengizinkan request dari luar
app.use(cors());
app.use(express.json());

// "Database" sementara: simpan user di array (nanti bisa diganti database beneran)
const users = [];

/**
 * REGISTER
 * POST /api/register
 * body:
 * {
 *   "name": "Nama Lengkap",
 *   "username": "usernameuser",
 *   "email": "user@mail.com",
 *   "password": "123456"
 * }
 */
app.post("/api/register", (req, res) => {
  const { name, username, email, password } = req.body;

  // cek field wajib
  if (!name || !username || !email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Semua field harus diisi" });
  }

  // cek apakah email/username sudah dipakai
  const existing = users.find(
    (u) => u.email === email || u.username === username
  );
  if (existing) {
    return res.status(400).json({
      success: false,
      message: "Email atau username sudah terdaftar",
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    username,
    email,
    password, // catatan: nanti seharusnya di-hash
  };

  users.push(newUser);
  console.log("User terdaftar:", newUser);

  return res.json({ success: true, message: "Registrasi berhasil" });
});

/**
 * LOGIN
 * POST /api/login
 * body:
 * {
 *   "identifier": "usernameAtauEmail",
 *   "password": "123456"
 * }
 */
app.post("/api/login", (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({
      success: false,
      message: "Username/email dan password harus diisi",
    });
  }

  const user = users.find(
    (u) =>
      (u.username === identifier || u.email === identifier) &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Username/email atau password salah",
    });
  }

  console.log("User login:", user);

  return res.json({
    success: true,
    message: "Login berhasil",
    user: {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
    },
  });
});

// route sederhana untuk cek server hidup
app.get("/", (req, res) => {
  res.send("Vibra backend berjalan 🚀");
});

// jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
