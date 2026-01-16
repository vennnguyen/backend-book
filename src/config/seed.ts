import "dotenv/config";
import mongoose from "mongoose";

import roleModel from "models/role.model";
import userModel from "models/user.model";
import categoryModel from "models/category.model";
import bookModel from "models/product.model";

const MONGO_URI = process.env.MONGO_URI as string;

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected MongoDB");

  // ❌ Xóa dữ liệu cũ
  await roleModel.deleteMany({});
  await userModel.deleteMany({});
  await categoryModel.deleteMany({});
  await bookModel.deleteMany({});

  // 1️⃣ Roles
  const adminRole = await roleModel.create({ name: "admin" });
  const userRole = await roleModel.create({ name: "user" });

  // 2️⃣ Users
  const admin = await userModel.create({
    name: "Admin",
    email: "admin@gmail.com",
    password: "123456", // tạm thời, sau này hash
    roleId: adminRole._id,
  });

  const user = await userModel.create({
    name: "User",
    email: "user@gmail.com",
    password: "123456",
    roleId: userRole._id,
  });

  // 3️⃣ Categories
  const lapTrinh = await categoryModel.create({
    name: "Lập trình",
    slug: "lap-trinh",
  });

  const kyNang = await categoryModel.create({
    name: "Kỹ năng",
    slug: "ky-nang",
  });

  // 4️⃣ Books
  await bookModel.create([
    {
      title: "Node.js Cơ Bản",
      author: "Tuan Anh",
      price: 120000,
      stock: 10,
      categoryId: lapTrinh._id,
    },
    {
      title: "TypeScript Thực Chiến",
      author: "Tuan Anh",
      price: 150000,
      stock: 8,
      categoryId: lapTrinh._id,
    },
    {
      title: "Kỹ Năng Giao Tiếp",
      author: "Nguyễn Văn A",
      price: 90000,
      stock: 15,
      categoryId: kyNang._id,
    },
  ]);

  console.log(" Seed data thành công");
  process.exit(0);
};

export default seed;
