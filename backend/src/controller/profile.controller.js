import User from "../models/user.model.js";
import CodeReview from "../models/codeReview.model.js";

// Get user profile with stats
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId; // From auth middleware

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    // Get user's code reviews
    const reviews = await CodeReview.find({ userId }).sort({ createdAt: -1 });
    
    // Calculate stats
    const totalReviews = reviews.length;
    const totalCodeLines = reviews.reduce((sum, review) => {
      return sum + (review.code.split("\n").length || 0);
    }, 0);

    // Get language breakdown
    const languageBreakdown = {};
    reviews.forEach((review) => {
      const lang = review.language || "unknown";
      languageBreakdown[lang] = (languageBreakdown[lang] || 0) + 1;
    });

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        joinedDate: user.joinedDate,
      },
      stats: {
        totalReviews,
        totalCodeLines,
        languageBreakdown,
        averageCodeQuality: user.averageCodeQuality,
      },
      recentReviews: reviews.slice(0, 5), // Last 5 reviews
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get full review history (paginated)
export const getReviewHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const reviews = await CodeReview.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await CodeReview.countDocuments({ userId });

    res.json({
      success: true,
      reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching review history:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, bio, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { name, bio, avatar },
      { new: true }
    ).select("-password");

    res.json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get review statistics for dashboard
export const getReviewStats = async (req, res) => {
  try {
    const userId = req.userId;

    const reviews = await CodeReview.find({ userId });

    // Calculate various stats
    const stats = {
      totalReviews: reviews.length,
      reviewsByLanguage: {},
      reviewsByDate: {},
      reviewsByStatus: {},
      totalCodeCharacters: 0,
      averageCodeLength: 0,
    };

    reviews.forEach((review) => {
      // By language
      const lang = review.language || "unknown";
      stats.reviewsByLanguage[lang] = (stats.reviewsByLanguage[lang] || 0) + 1;

      // By date (YYYY-MM-DD)
      const date = new Date(review.createdAt).toISOString().split("T")[0];
      stats.reviewsByDate[date] = (stats.reviewsByDate[date] || 0) + 1;

      // By status
      const status = review.status || "pending";
      stats.reviewsByStatus[status] = (stats.reviewsByStatus[status] || 0) + 1;

      // Code metrics
      stats.totalCodeCharacters += review.code.length;
    });

    if (reviews.length > 0) {
      stats.averageCodeLength = Math.round(
        stats.totalCodeCharacters / reviews.length
      );
    }

    res.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete a review
export const deleteReview = async (req, res) => {
  try {
    const userId = req.userId;
    const reviewId = req.params.id;

    const review = await CodeReview.findById(reviewId);
    if (!review) {
      return res.status(404).json({ success: false, error: "Review not found" });
    }

    // Check if user owns this review
    if (review.userId.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, error: "Unauthorized" });
    }

    await CodeReview.findByIdAndDelete(reviewId);

    res.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};