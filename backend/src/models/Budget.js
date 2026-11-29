import mongoose from "mongoose";
const budgetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  monthKey: { type: String, required: true },
  total: { type: Number, required: true, min: 0 },
  categories: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true });
budgetSchema.index({ user: 1, monthKey: 1 }, { unique: true });
export default mongoose.model("Budget", budgetSchema);
