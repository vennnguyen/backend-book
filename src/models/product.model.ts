import mongoose from "mongoose";
import { array } from "zod";
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    image: { type: String },
    quantity: { type: Number, default: 0 },
    sold: { type: Number, default: 0 },
    publisherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Publisher",
      // required: true,
    },
    categoryId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category-detail",

        // required: true,
      },
    ],
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },

    pages: { type: Number },
    publishYear: { type: Number },
    description: { type: String },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
