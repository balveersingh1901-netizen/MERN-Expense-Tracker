import { Router } from "express";
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth);
const validTypes = ["income", "expense"];

router.get("/", async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (validTypes.includes(req.query.type)) filter.type = req.query.type;
    const transactions = await Transaction.find(filter).sort({ createdAt: -1 });
    res.json({ transactions });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { type, source, category, amount, date, description = "" } = req.body;
    if (!validTypes.includes(type)) return res.status(400).json({ message: "Invalid transaction type." });
    if (!date || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return res.status(400).json({ message: "Enter a valid date and amount." });
    if (type === "income" && !String(source || "").trim()) return res.status(400).json({ message: "Income source is required." });
    if (type === "expense" && !String(category || "").trim()) return res.status(400).json({ message: "Expense category is required." });
    const transaction = await Transaction.create({ user: req.user._id, type, source, category, amount: Number(amount), date, description });
    res.status(201).json({ transaction });
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid transaction id." });
    const { type, source, category, amount, date, description = "" } = req.body;
    if (!validTypes.includes(type) || !date || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return res.status(400).json({ message: "Enter valid transaction details." });
    if (type === "income" && !String(source || "").trim()) return res.status(400).json({ message: "Income source is required." });
    if (type === "expense" && !String(category || "").trim()) return res.status(400).json({ message: "Expense category is required." });
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { type, source, category, amount: Number(amount), date, description },
      { new: true, runValidators: true }
    );
    if (!transaction) return res.status(404).json({ message: "Transaction not found." });
    res.json({ transaction });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid transaction id." });
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found." });
    res.json({ message: "Transaction deleted." });
  } catch (error) { next(error); }
});
export default router;
