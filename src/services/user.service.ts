import userModel from "models/user.model";

const getUserService = async () => {
  const user = await userModel.find();
  return user;
};
const getUserByIdService = async (id: string) => {
  const user = await userModel.findById(id);

  return user;
};
export { getUserService, getUserByIdService };
