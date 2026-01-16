import mongoose from "mongoose";
import { boolean } from "zod";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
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
    active: { type: boolean, default: true },
    cardID: { type: String },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
