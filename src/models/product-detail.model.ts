import mongoose from "mongoose";
const productDetailSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
    },
    publisherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Publisher",
      required: true,
    },
    pages: { type: Number },
    publishYear: { type: Number },
    description: { type: String },
  },
  { timestamps: true }
);

export const ProductDetail = mongoose.model(
  "ProductDetail",
  productDetailSchema
);
