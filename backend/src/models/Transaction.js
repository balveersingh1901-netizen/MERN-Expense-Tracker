import mongoose from "mongoose";
const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type: { type: String, enum: ["income", "expense"], required: true },
  source: { type: String, trim: true },
  category: { type: String, trim: true },
  amount: { type: Number, required: true, min: 0.01 },
  date: { type: String, required: true },
  description: { type: String, trim: true, maxlength: 500, default: "" },
}, { timestamps: true });
export default mongoose.model("Transaction", transactionSchema);
