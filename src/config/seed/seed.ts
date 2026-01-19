import "dotenv/config";
import connectDB from "../db";

import { Category } from "models/category.model";
import { CategoryDetail } from "models/category-detail.model";

const seed = async () => {
  try {
    await connectDB();

    //categories
    await Category.deleteMany();
    const categories = [
      { name: "Hư cấu" },
      { name: "Phi hư cấu" },
      { name: "Thiếu nhi" },
      { name: "Phân loại khác" },
    ];
    await Category.insertMany(categories);
    //categories detail
    await CategoryDetail.deleteMany();
    const huCau = await Category.findOne({ name: "Hư cấu" });
    const huCauDetails = [
      "Văn học hiện đại",
      "Văn học kinh điển",
      "Văn học thiếu nhi",
      "Lãng mạn",
      "Kỳ ảo",
      "Trinh thám - Kinh dị",
      "Khoa học Viễn tưởng",
      "Phiêu lưu ly kỳ",
      "Tản văn",
      "Truyện tranh (graphic novel)",
      "Sách tranh (Picture book)",
      "Thơ - kịch",
      "Light novel",
      "Sách tô màu",
    ];
    const data = huCauDetails.map((name) => ({
      categoryId: huCau._id,
      name,
    }));

    await CategoryDetail.insertMany(data);

    const phiHuCau = await Category.findOne({ name: "Phi hư cấu" });
    const phiHuCauDetails = [
      "Triết học",
      "Sử học",
      "Khoa học",
      "Kinh doanh",
      "Kinh tế chính trị",
      "Kỹ năng",
      "Nghệ thuật",
      "Nuôi dạy con",
      "Tiểu luận - phê bình",
      "Tâm lý ứng dụng",
      "Tâm lý học",
      "Hồi ký",
      "Y học - Sức khỏe",
      "Tâm linh - Tôn giáo",
      "Kiến thức phổ thông",
      "Phong cách sống",
    ];
    const dataPhiHuCauDetails = phiHuCauDetails.map((name) => ({
      categoryId: phiHuCau._id,
      name,
    }));
    await CategoryDetail.insertMany(dataPhiHuCauDetails);

    const thieuNhi = await Category.findOne({ name: "Thiếu nhi" });
    const thieuNhidetails = ["0-5 tuổi", "6-8 tuổi", "9-12 tuổi", "13-15 tuổi"];
    await CategoryDetail.insertMany(
      thieuNhidetails.map((name) => ({
        categoryId: thieuNhi._id,
        name,
      }))
    );
    const phanLoaiKhac = await Category.findOne({ name: "Phân loại khác" });
    const details = [
      "Sách bán chạy",
      "Sách mới xuất bản",
      "Sách sắp xuất bản",
      "Sách được giải thưởng",
      "Sách pop-up, lift-the-flaps",
      "Nghiên cứu Việt Nam",
      "Việt Nam danh tác",
      "Tác giả Việt Nam",
      "Bản đặc biệt",
      "Phụ kiện - Quà tặng",
    ];

    await CategoryDetail.insertMany(
      details.map((name) => ({
        categoryId: phanLoaiKhac._id,
        name,
      }))
    );
  } catch (error) {
    console.log("lỗi thêm data: ", error);
  }
};

export default seed;
