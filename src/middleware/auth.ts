import { Response, Request, NextFunction } from "express";
import jwt, { decode, JwtPayload } from "jsonwebtoken";
import "dotenv/config";

import { findUserById } from "services/user.service";
interface AccessTokenPayload extends JwtPayload {
  userId: string;
}
const protectedRoute = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //lấy access_token từ header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; //Bearer <token>

    if (!token) {
      return res.status(401).json({ message: "Không tìm thấy access token" });
    }
    //xác minh token hợp lệ
    jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET,
      async (error, decoded) => {
        if (error) {
          console.error(error);
          return res
            .status(403)
            .json({ message: "Access token hết hạn hoặc không đúng" });
        }
        if (!decoded || typeof decoded === "string") {
          return res.status(403).json({ message: "Token không hợp lệ" });
        }

        const payload = decoded as AccessTokenPayload;
        //tìm user
        const user = await findUserById(payload.userId);
        if (!user) {
          return res.status(403).json({ message: "Người dùng không tồn tại " });
        }
        //trả user vào req
        req.user = user;
        next();
      },
    );
  } catch (error) {
    console.error("Lỗi khi xác minh JWT trong middleware: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
export { protectedRoute };
