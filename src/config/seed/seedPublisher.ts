import "dotenv/config";
import connectDB from "../db";

import { Publisher } from "models/publisher.model";

const seed = async () => {
  try {
    await connectDB();
    await Publisher.deleteMany();
    const publishers = [
      { name: "NXB Trẻ" },
      { name: "NXB Kim Đồng" },
      { name: "NXB Văn Học" },
      { name: "NXB Hội Nhà Văn" },
      { name: "NXB Lao Động" },
      { name: "NXB Tổng Hợp TP.HCM" },

      { name: "Penguin Random House" },
      { name: "HarperCollins" },
      { name: "Simon & Schuster" },
      { name: "McGraw-Hill Education" },

      { name: "Bloomsbury Publishing" },
      { name: "Oxford University Press" },
      { name: "Macmillan Publishers" },

      { name: "Kodansha" },
      { name: "Shinchosha" },
      { name: "Shogakukan" },

      { name: "Gallimard" },
      { name: "Éditions du Seuil" },

      { name: "Suhrkamp Verlag" },
      { name: "Reclam Verlag" },

      { name: "AST Publishing" },
      { name: "Eksmo" },

      { name: "People’s Literature Publishing House" },
      { name: "Ming Pao Publishing" },
    ];

    publishers.map(async (item) => {
      await Publisher.insertOne({
        name: item.name,
      });
    });
  } catch (error) {
    console.log("lỗi thêm data: ", error);
  }
};

export default seed;
