import "dotenv/config";
import connectDB from "../db";

import { Publisher } from "models/publisher.model";
import { Role } from "models/role.model";
import bcrypt from "bcrypt";
import { User } from "models/user.model";

const seed = async () => {
  try {
    await connectDB();
    await Role.deleteMany();
    // role
    const roles = [
      { name: "ADMIN", description: "Toàn quyền" },
      {
        name: "USER",
        description: "Quyền cơ bản",
      },
    ];
    await Role.insertMany(roles);
    await User.deleteMany();
    const users = [
      { username: "user1@gmail.com" },
      { username: "user2@gmail.com" },
      { username: "user3@gmail.com" },
      { username: "user4@gmail.com" },
      { username: "user5@gmail.com" },
      { username: "user6@gmail.com" },
      { username: "user7@gmail.com" },
      { username: "user8@gmail.com" },
      { username: "user9@gmail.com" },
      { username: "user10@gmail.com," },
    ];
    const roleQuery = await Role.findOne({ name: "ADMIN" });
    if (roleQuery) {
      for (let i = 0; i < users.length - 5; i++) {
        const password = await bcrypt.hash("123456", 10);
        await User.insertOne({
          username: users[i].username,
          password: password,
          roleId: roleQuery._id,
        });
      }
    }
    const roleQueryUser = await Role.findOne({ name: "USER" });
    if (roleQueryUser) {
      for (let i = 5; i < users.length; i++) {
        const password = await bcrypt.hash("123456", 10);
        await User.insertOne({
          username: users[i].username,
          password: password,
          roleId: roleQueryUser._id,
        });
      }
    }
  } catch (error) {
    console.log("lỗi thêm data: ", error);
  }
};

export default seed;
