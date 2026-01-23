import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import crypto from "crypto";
import { Response, Request } from "express";
import {
  createSession,
  createUser,
  deleteSession,
  findSession,
  findUser,
  isEmailExist,
} from "services/auth.service";

const ACCESS_TOKEN_TTL = "30m";
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 100; // 14 ngày
const signUpController = async (req: Request, res: Response) => {
  try {
    const { email, password, phone, lastName, firstName } = req.body;
    if (!email || !password || !phone || !lastName || !firstName) {
      return res.status(400).json({
        message:
          "Không thể thiếu email, password, phone, last name, first name",
      });
    }
    //kiểm tra email tồn tại chưa
    const exits = await isEmailExist(email);
    if (exits) {
      return res.status(403).json({ message: "Email đã tồn tại" });
    }
    //mã hóa password
    const hashPassword = await bcrypt.hash(password, 10);
    //tạo user mới
    const fullName = lastName + " " + firstName;
    const user = await createUser(email, hashPassword, phone, fullName);
    //trả về client
    return res.status(201).json({ message: "Tạo tài khoản thành công", user });
  } catch (error) {
    console.error("Lỗi khi gọi sign up: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

const signInController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Không thể thiếu email, password",
      });
    }
    // kiểm tra password
    const user = await findUser(email);
    if (!user) {
      return res
        .status(401)
        .json({ message: "Username hoặc mật khẩu không chính xác" });
    }
    const passwordCorrect = await bcrypt.compare(password, user.password);
    if (!passwordCorrect) {
      return res
        .status(401)
        .json({ message: "Username hoặc mật khẩu không chính xác" });
    }
    //nếu đúng tạo jwt
    const accessToken = await jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL },
    );

    //tạo refresh token
    const refreshToken = await crypto.randomBytes(64).toString("hex");

    //tạo session mới để lưu refresh token
    const session = await createSession(
      String(user._id),
      refreshToken,
      REFRESH_TOKEN_TTL,
    );

    //trả về cookies
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true, // không truy cập bằng js
      secure: true, // chỉ gửi qua https
      sameSite: "none", //be và fe deploy riêng
      maxAge: REFRESH_TOKEN_TTL,
    });

    return res
      .status(201)
      .json({ message: "Đăng nhập thành công", accessToken });
  } catch (error) {
    console.error("Lỗi khi gọi sign in: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

const signOutController = async (req: Request, res: Response) => {
  //lấy refresh_token từ cookies
  const token = req.cookies?.refreshToken;
  //xóa refresh_token trong session
  if (token) {
    await deleteSession(token);
    //xóa token trong cookies
    res.clearCookie("refreshToken");
  }
  return res.sendStatus(204);
};

const refreshTokenController = async (req: Request, res: Response) => {
  try {
    // lấy refresh token từ cookies
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({ message: "Lỗi không có token" });
    }
    // so với refresh token trong db
    const session = await findSession(token);
    if (!session) {
      return res
        .status(403)
        .json({ message: "Token không hợp lệ hoặc hết hạn" });
    }
    // kiểm tra hạn sd
    if (session.expiresAt < new Date()) {
      return res.status(403).json({ message: "Token hết hạn" });
    }
    //tạo access mới
    const accessToken = jwt.sign(
      { userId: session.userId },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: ACCESS_TOKEN_TTL,
      },
    );
    //trả về client
    return res.status(200).json({ accessToken });
  } catch (error) {
    console.error("Lỗi khi gọi refresh token ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
export {
  signUpController,
  signInController,
  signOutController,
  refreshTokenController,
};
