import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  type: String, // Deposit, Withdraw, Transfer, Create
  user: String, // اسم العميل الرئيسي
  details: String,
  date: { type: Date, default: Date.now },
});

export const Transaction = mongoose.model("Transaction", transactionSchema);
