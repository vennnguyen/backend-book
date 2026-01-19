import { Product } from "models/product.model";

const getProductService = async () => {
  return await Product.find();
};
export { getProductService };
