import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

const app = express();
app.use(express.json());

app.post("/api/register", async (req, res) => {
  const { username = "", email = "", password = "", role } = req.body;
  const un = String(username).trim();
  const em = String(email).trim().toLowerCase();
  const errors = {};

  if (!un) errors.username = "Please enter a username.";
  else if (await User.exists({ usernameLower: un.toLowerCase() }))
    errors.username = "This username is already taken.";

  if (!/^[^\s@]+@cvsu\.edu\.ph$/.test(em))
    errors.email = "Please use your CvSU email (@cvsu.edu.ph).";
  else if (await User.exists({ email: em }))
    errors.email = "An account is already registered with this CvSU email address.";

  if (String(password).length < 8)
    errors.pw = "Password must be at least 8 characters.";

  if (Object.keys(errors).length) return res.status(400).json({ errors });

  await User.create({
    username: un,
    usernameLower: un.toLowerCase(),
    email: em,
    passwordHash: await bcrypt.hash(String(password), 10),
    name: un,
    short: un,
    role: role === "Professor" ? "Professor" : "Student",
  });
  res.status(201).json({ ok: true });
});

app.post("/api/login", async (req, res) => {
  const em = String(req.body.email || "").trim().toLowerCase();
  const user = await User.findOne({ email: em });
  const ok = user && (await bcrypt.compare(String(req.body.password || ""), user.passwordHash));
  if (!ok) return res.status(401).json({ message: "Invalid email or password." });
  res.json({
    user: { id: user._id, email: user.email, name: user.name, short: user.short, role: user.role },
  });
});

console.log("Connecting to MongoDB...");
try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
} catch (err) {
  console.error("Could not connect:", err.message);
  process.exit(1);
}
console.log("MongoDB connected");

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("API running on http://localhost:" + port));