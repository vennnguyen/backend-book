import { User } from "models/user.model";

const findUserById = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  return user;
};
export { findUserById };
