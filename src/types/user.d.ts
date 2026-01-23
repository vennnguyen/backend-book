import { IUser } from "../models/user.model"; // hoặc type user của bạn

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}
