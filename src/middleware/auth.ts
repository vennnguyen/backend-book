// import { Response, Request, NextFunction } from "express";
// import jwt, { decode, JwtPayload } from "jsonwebtoken";
// import "dotenv/config";

import { findUserById } from "services/user.service";
// interface AccessTokenPayload extends JwtPayload {
//   userId: string;
// }
// const protectedRoute = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     //lấy access_token từ header
//     const authHeader = req.headers["authorization"];
//     const token = authHeader && authHeader.split(" ")[1]; //Bearer <token>

//     if (!token) {
//       return res.status(401).json({ message: "Không tìm thấy access token" });
//     }
//     //xác minh token hợp lệ
//     jwt.verify(
//       token,
//       process.env.ACCESS_TOKEN_SECRET,
//       async (error, decoded) => {
//         if (error) {
//           console.error(error);
//           return res
//             .status(403)
//             .json({ message: "Access token hết hạn hoặc không đúng" });
//         }
//         if (!decoded || typeof decoded === "string") {
//           return res.status(403).json({ message: "Token không hợp lệ" });
//         }

//         const payload = decoded as AccessTokenPayload;
//         //tìm user
//         const user = await findUserById(payload.userId);
//         if (!user) {
//           return res.status(403).json({ message: "Người dùng không tồn tại " });
//         }
//         //trả user vào req
//         req.user = user;
//         next();
//       },
//     );
//   } catch (error) {
//     console.error("Lỗi khi xác minh JWT trong middleware: ", error);
//     return res.status(500).json({ message: "Lỗi hệ thống" });
//   }
// };
// export { protectedRoute };

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

// import { findUserById } from "../service/user.service";

export const protectedRoute = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  //authorization -xác minh user là ai
  try {
    //lấy token từ header
    const secret = process.env.ACCESS_TOKEN_SECRET;
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; //Bearer <token>

    if (!token) {
      return res.status(401).json({ message: "Không tìm thấy token" });
    }
    //xác nhận token hợp lệ
    jwt.verify(token, secret, async (err, decodeUser) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            message: "ACCESS_TOKEN_EXPIRED",
          });
        }

        return res.status(403).json({
          message: "TOKEN_INVALID",
        });
      }
      // tìm user
      const user = await findUserById(
        (decodeUser as { userId: string }).userId,
      );
      if (!user) {
        return res.status(403).json({ message: "Người dùng không tồn tại" });
      }
      //trả về trong req
      req.user = user;
      next();
    });
  } catch (error) {
    console.error("Lỗi khi xác minh:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

// export const protectedRoute = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const authHeader = req.headers.authorization;
//     const token = authHeader?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Không tìm thấy token" });
//     }

//     const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as {
//       userId: string;
//     };

//     const user = await findUserById(decoded.userId);
//     console.log(user);

//     if (!user) {
//       return res.status(403).json({ message: "Người dùng không tồn tại" });
//     }
//     req.user = user;
//     console.log("REQ.USER SET:", req.user);
//     next();
//   } catch (error) {
//     console.error("error: ", error);
//     return res.status(403).json({ message: "Token không đúng hoặc hết hạn" });
//   }
// };
