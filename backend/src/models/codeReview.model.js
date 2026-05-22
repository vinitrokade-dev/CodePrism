import mongoose from "mongoose";

const codeReviewSchema = new mongoose.Schema(
  {
    code:     { type: String, required: true },
    review:   { type: String, required: true },
    language: { type: String, default: "txt" },
    status:   { type: String, default: "reviewed" },
    userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    // null = guest review, ObjectId = logged-in user's review
  },
  { timestamps: true }
);

export default mongoose.model("CodeReview", codeReviewSchema);