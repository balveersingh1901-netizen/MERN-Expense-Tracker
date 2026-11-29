import { Router } from "express";
import Budget from "../models/Budget.js";
import requireAuth from "../middleware/requireAuth.js";
const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const budgets = await Budget.find({ user: req.user._id });
    res.json({ budgets });
  } catch (error) { next(error); }
});

router.put("/", async (req, res, next) => {
  try {
    const { monthKey, total, categories = {} } = req.body;
    if (!/^\d{4}-\d{2}$/.test(String(monthKey || ""))) return res.status(400).json({ message: "Select a valid budget month." });
    if (!Number.isFinite(Number(total)) || Number(total) <= 0) return res.status(400).json({ message: "Enter a valid monthly budget." });
    const cleanCategories = {};
    for (const [key, value] of Object.entries(categories || {})) {
      const amount = Number(value || 0);
      if (!Number.isFinite(amount) || amount < 0) return res.status(400).json({ message: `Invalid budget amount for ${key}.` });
      cleanCategories[key] = amount;
    }
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, monthKey },
      { total: Number(total), categories: cleanCategories },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json({ budget });
  } catch (error) { next(error); }
});
export default router;
