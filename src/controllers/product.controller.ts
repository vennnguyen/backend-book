import { Request, Response } from "express";
import { getProductService } from "services/product.service";

const getProduct = async (req: Request, res: Response) => {
  try {
    const products = await getProductService();
    if (products) {
      return res.status(200).json({ products });
    }
  } catch (error) {
    console.error("Lỗi khi gọi api", error);
    return res.status(500);
  }
};
export { getProduct };
