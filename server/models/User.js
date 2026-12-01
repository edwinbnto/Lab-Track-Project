import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    usernameLower: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
    short: { type: String, required: true },
    role: { type: String, enum: ["Student", "Professor", "Admin"], default: "Student" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);