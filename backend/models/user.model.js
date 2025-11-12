import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true },
    text: { type: String, required: true },
    email: { type: String, required: true }, // ✅ stores which user sent it
    timestamp: { type: Date, default: Date.now },
  },
  { collection: "UserMessages" }
);

export default mongoose.model("UserMessage", userSchema);
