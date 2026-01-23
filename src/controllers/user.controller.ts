import { log } from "console";
import { Request, Response } from "express";

// import { getUserByIdService, getUserService } from "services/user.service";

const authMeController = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    return res.status(200).json({
      user,
    });
  } catch (error) {
    console.error("Lỗi khi fetch me", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
// const getUser = async (req: Request, res: Response) => {
//   try {
//     const users = await getUserService();
//     if (users) {
//       return res.status(200).json({ users });
//     }
//   } catch (error) {
//     console.error("Lỗi khi gọi api", error);
//     return res.status(500);
//   }
// };

// const getUserById = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const user = await getUserByIdService(id);
//     if (user) {
//       return res.status(200).json({ user });
//     }
//   } catch (error) {
//     console.error("Lỗi khi gọi server: ", error);
//     return res.status(500);
//   }
// };

// const updateUser = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, phone, role } = req.body;
//   } catch (error) {}
// };
export { authMeController };
