import express from "express";
import History from "../models/history.model.js";
import verifyToken from "../middleware/Auth.middleware.js";

const router = express.Router();

// POST /history/save
router.post("/save", verifyToken, async (req, res) => {
  console.log("/review-history/save");
  console.log("user:",req.user);
  console.log("body",req,body)
  try {
    const { type, title, description, code, language, output, input } = req.body;
    if (!type || !title)
      return res.status(400).json({ success: false, message: "type and title are required" });

    const activity = await History.create({
      userId:      req.user.userId,
      type,
      title,
      description: description || "",
      code:        code        || "",
      language:    language    || "",
      output:      output      || "",
      input:       input       || "",
    });
    return res.status(201).json({ success: true, activity });
  } catch (err) {
    console.error("History save error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /history/stats <- must be before /:id
router.get("/stats", verifyToken, async (req, res) => {
  try {
    const stats = await History.aggregate([
      { $match: { userId: req.user.userId } },
      { $group: { _id: "$type", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    return res.status(200).json({ success: true, stats });
  } catch (err) {
    console.error("History stats error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /history
router.get("/", verifyToken, async (req, res) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const skip  = (page - 1) * limit;
    const filter = { userId: req.user.userId };

    if (req.query.type)   filter.type = req.query.type;
    if (req.query.search) {
      const re = new RegExp(req.query.search, "i");
      filter.$or = [{ title: re }, { description: re }, { code: re }];
    }

    const [activities, total] = await Promise.all([
      History.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      History.countDocuments(filter),
    ]);
    return res.status(200).json({
      success: true,
      activities,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("History fetch error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// DELETE /history  ← clear all; MUST be before /:id
router.delete("/", verifyToken, async (req, res) => {
  try {
    await History.deleteMany({ userId: req.user.userId });
    return res.status(200).json({ success: true, message: "All history cleared" });
  } catch (err) {
    console.error("History clear error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

// DELETE /history/:id  ← specific delete; MUST be after bare /
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const activity = await History.findOneAndDelete({
      _id:    req.params.id,
      userId: req.user.userId,
    });
    if (!activity)
      return res.status(404).json({ success: false, message: "Activity not found" });
    return res.status(200).json({ success: true, message: "Deleted" });
  } catch (err) {
    console.error("History delete error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;