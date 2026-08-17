import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      default: "",
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: function () {
        return this.authProvider !== "google";
      },
    },
    bio: {
      type: String,
      default: "",
      maxlength: 200,
    },
    avatar: { type: String, default: "" },
    googleId: { type: String, default: null },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  // Skip hashing if there's no password (Google users) or it wasn't changed
  if (!this.password || !this.isModified("password")) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  if (!this.password) return false; // Google-only account has no password to compare
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);