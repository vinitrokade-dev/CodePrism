import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["review", "visualize", "search", "code_execution", "conversion"],
      required: true,
    },
    title:       { type: String, required: true },
    description: { type: String, default: "" },
    code:        { type: String, default: "" },
    language:    { type: String, default: "" },
    output:      { type: String, default: "" },
    input:       { type: String, default: "" },
  },
  { timestamps: true }
);

const History = mongoose.model("History", historySchema);
export default History;