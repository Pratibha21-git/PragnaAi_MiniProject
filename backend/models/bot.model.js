import mongoose from "mongoose";

const botSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    email: { type: String, required: true }, // ✅ bot reply for which user
    timestamp: { type: Date, default: Date.now },
  },
  { collection: "BotMessages" }
);

export default mongoose.model("BotMessage", botSchema);
