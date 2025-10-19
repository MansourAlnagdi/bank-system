import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  balance: { type: Number, default: 0 },
  password: String, // hashed password لو حبيت تضيف login بعدين
});

export const User = mongoose.model("User", userSchema);
