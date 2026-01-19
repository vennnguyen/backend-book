import mongoose from "mongoose";
import { boolean } from "zod";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: String },
    addresses: [
      {
        type: String,
      },
    ],
    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    active: { type: Boolean, default: true },
    cardID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cart",
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      // required: true,
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
