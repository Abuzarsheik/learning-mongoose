import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
    },

    isAvailable: {
      type: Boolean,
      required: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    //   username: String,
    //   email: String,
    //   isAvailable: Boolean,
  },
  {
    timestamps: true,
  }
);
export const User = mongoose.model("User", userSchema);
