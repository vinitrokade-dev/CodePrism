import User from "../models/user.model.js";
import CodeReview from "../models/codeReview.model.js";

// =========================================================================
// GET /profile
// =========================================================================
export const getUserProfile = async (req, res) => {
  try {
    const user = req.user;

    const reviewCount = await CodeReview.countDocuments({ userId: user._id });
    const visualizationCount = 0;

    res.json({
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      avatar: user.avatar,
      stats: {
        reviews: reviewCount,
        visualizations: visualizationCount,
      },
    });
  } catch (err) {
    console.error("getUserProfile error:", err.message);
    res.status(500).json({ message: "Failed to load profile" });
  }
};

// =========================================================================
// GET /profile/history
// =========================================================================
export const getReviewHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [reviews, total] = await Promise.all([
      CodeReview.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      CodeReview.countDocuments({ userId }),
    ]);

    res.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("getReviewHistory error:", err.message);
    res.status(500).json({ message: "Failed to load review history" });
  }
};

// =========================================================================
// GET /profile/stats
// =========================================================================
export const getReviewStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const total = await CodeReview.countDocuments({ userId });

    const byLanguage = await CodeReview.aggregate([
      { $match: { userId } },
      { $group: { _id: "$language", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      totalReviews: total,
      byLanguage,
    });
  } catch (err) {
    console.error("getReviewStats error:", err.message);
    res.status(500).json({ message: "Failed to load stats" });
  }
};

// =========================================================================
// PUT /profile/update
// =========================================================================
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, username, bio } = req.body;

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({ message: "Name can't be empty" });
    }

    if (username !== undefined && username.trim()) {
      const existing = await User.findOne({
        username: username.trim(),
        _id: { $ne: userId },
      });
      if (existing) {
        return res.status(409).json({ message: "Username already taken" });
      }
    }

    const updateFields = {};
    if (name !== undefined) updateFields.name = name.trim();
    if (username !== undefined) updateFields.username = username.trim();
    if (bio !== undefined) updateFields.bio = bio.trim().slice(0, 200);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Profile updated",
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        username: updatedUser.username,
        email: updatedUser.email,
        bio: updatedUser.bio,
        avatar: updatedUser.avatar,
      },
    });
  } catch (err) {
    console.error("updateUserProfile error:", err.message);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

// =========================================================================
// DELETE /profile/review/:id
// =========================================================================
export const deleteReview = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const review = await CodeReview.findOne({ _id: id, userId });
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    await CodeReview.deleteOne({ _id: id });

    res.json({ message: "Review deleted" });
  } catch (err) {
    console.error("deleteReview error:", err.message);
    res.status(500).json({ message: "Failed to delete review" });
  }
};
