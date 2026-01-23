import { Session } from "models/session.model";
import { User } from "models/user.model";

const isEmailExist = async (user: string) => {
  const email = await User.findOne({ username: user });
  if (email) return true;
  return false;
};

const createUser = async (
  username: string,
  password: string,
  phone: string,
  fullName: string,
) => {
  const user = await User.create({
    username,
    password,
    phone,
    fullName,
  });
  return user;
};
const findUser = async (username: string) => {
  const user = await User.findOne({ username });
  return user;
};
const createSession = async (
  userId: string,
  refreshToken: string,
  expiresAt: number,
) => {
  const session = await Session.create({
    userId,
    refreshToken,
    expiresAt: new Date(Date.now() + expiresAt),
  });
  return session;
};
const deleteSession = async (refreshToken: string) => {
  return await Session.deleteOne({ refreshToken });
};

const findSession = async (refreshToken: string) => {
  return await Session.findOne({ refreshToken });
};
export {
  isEmailExist,
  createUser,
  findUser,
  createSession,
  deleteSession,
  findSession,
};
