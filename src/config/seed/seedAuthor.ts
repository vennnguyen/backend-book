import "dotenv/config";
import connectDB from "../db";
import { Author } from "models/author.model";

const seed = async () => {
  try {
    await connectDB();
    await Author.deleteMany();
    const authors = [
      { name: "Nguyễn Nhật Ánh", address: "Việt Nam" },
      { name: "Nam Cao", address: "Việt Nam" },
      { name: "Tô Hoài", address: "Việt Nam" },
      { name: "Nguyễn Du", address: "Việt Nam" },
      { name: "Bảo Ninh", address: "Việt Nam" },
      { name: "Dương Thu Hương", address: "Việt Nam" },

      { name: "Stephen King", address: "Mỹ" },
      { name: "Ernest Hemingway", address: "Mỹ" },
      { name: "Mark Twain", address: "Mỹ" },
      { name: "Dale Carnegie", address: "Mỹ" },
      { name: "Daniel Kahneman", address: "Mỹ" },
      { name: "Peter Drucker", address: "Mỹ" },

      { name: "William Shakespeare", address: "Anh" },
      { name: "J.K. Rowling", address: "Anh" },
      { name: "Agatha Christie", address: "Anh" },
      { name: "George Orwell", address: "Anh" },
      { name: "Arthur Conan Doyle", address: "Anh" },

      { name: "Haruki Murakami", address: "Nhật Bản" },
      { name: "Osamu Dazai", address: "Nhật Bản" },
      { name: "Natsume Sōseki", address: "Nhật Bản" },
      { name: "Keigo Higashino", address: "Nhật Bản" },

      { name: "Victor Hugo", address: "Pháp" },
      { name: "Albert Camus", address: "Pháp" },
      { name: "Antoine de Saint-Exupéry", address: "Pháp" },

      { name: "Johann Wolfgang von Goethe", address: "Đức" },
      { name: "Hermann Hesse", address: "Đức" },

      { name: "Leo Tolstoy", address: "Nga" },
      { name: "Fyodor Dostoevsky", address: "Nga" },

      { name: "Lỗ Tấn", address: "Trung Quốc" },
      { name: "Kim Dung", address: "Trung Quốc" },
    ];
    authors.map(async (item) => {
      await Author.insertOne({
        name: item.name,
        address: item.address,
      });
    });
  } catch (error) {
    console.log("lỗi thêm data: ", error);
  }
};

export default seed;
