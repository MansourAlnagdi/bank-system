import express from "express";
import { User } from "../models/User.js";
import { Transaction } from "../models/Transaction.js";

const router = express.Router();

// Create User
router.post("/users", async (req, res) => {
  const { name, password } = req.body;
  const user = new User({ name, password, balance: 0 });
  await user.save();

  await Transaction.create({
    type: "Create",
    user: name,
    details: "Account created",
  });

  res.json({ message: "User created", user });
});

// Deposit
router.post("/deposit", async (req, res) => {
  const { userId, amount } = req.body;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.balance += amount;
  await user.save();

  await Transaction.create({
    type: "Deposit",
    user: user.name,
    details: `Deposited ${amount}`,
  });

  res.json({ message: `Deposited ${amount} to ${user.name}` });
});

// Withdraw
router.post("/withdraw", async (req, res) => {
  const { userId, amount } = req.body;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.balance < amount) return res.status(400).json({ message: "Insufficient balance" });

  user.balance -= amount;
  await user.save();

  await Transaction.create({
    type: "Withdraw",
    user: user.name,
    details: `Withdrew ${amount}`,
  });

  res.json({ message: `Withdrew ${amount} from ${user.name}` });
});

// Transfer
router.post("/transfer", async (req, res) => {
  const { fromId, toId, amount } = req.body;
  const fromUser = await User.findById(fromId);
  const toUser = await User.findById(toId);

  if (!fromUser || !toUser) return res.status(404).json({ message: "User not found" });
  if (fromUser.balance < amount) return res.status(400).json({ message: "Insufficient balance" });

  fromUser.balance -= amount;
  toUser.balance += amount;

  await fromUser.save();
  await toUser.save();

  await Transaction.create({
    type: "Transfer",
    user: fromUser.name,
    details: `Transferred ${amount} to ${toUser.name}`,
  });

  res.json({ message: `Transferred ${amount} from ${fromUser.name} to ${toUser.name}` });
});
// Get all users
router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});
// Get all transactions
router.get("/transactions", async (req, res) => {
  const transactions = await Transaction.find().sort({ date: -1 }); // أحدث الأول
  res.json(transactions);
});

// Optional: Get transactions for a specific user
router.get("/transactions/:userId", async (req, res) => {
  const { userId } = req.params;
  const transactions = await Transaction.find({ userId }).sort({ date: -1 });
  res.json(transactions);
});


export default router;
