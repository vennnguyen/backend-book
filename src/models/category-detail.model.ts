import mongoose from "mongoose";

const categoryDetailSchema = new mongoose.Schema(
  {
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

export const CategoryDetail = mongoose.model(
  "CategoryDetail",
  categoryDetailSchema
);
