import "dotenv/config";
import connectDB from "../db";
import { Product } from "models/product.model";
import { Author } from "models/author.model";

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    const books = [
      {
        name: "Mắt biếc",
        price: 85000,
        sold: 120,
        quantity: 50,
        pages: 300,
        publishYear: 1990,
        description:
          "Một tác phẩm được nhiều người bình chọn là hay nhất của nhà văn này. Một tác phẩm đang được dịch và giới thiệu tại Nhật Bản (theo thông tin từ các báo)… Bởi sự trong sáng của một tình cảm, bởi cái kết thúc rất, rất buồn khi suốt câu chuyện vẫn là những điều vui, buồn lẫn lộn (cái kết thúc không như mong đợi của mọi người). Cũng bởi, mắt biếc… năm xưa nay đâu (theo lời một bài hát)",
      },
      {
        name: "Tôi thấy hoa vàng trên cỏ xanh",
        price: 90000,
        sold: 200,
        quantity: 40,
        pages: 378,
        publishYear: 2010,
        description:
          "TNhững câu chuyện nhỏ xảy ra ở một ngôi làng nhỏ: chuyện người, chuyện cóc, chuyện ma, chuyện công chúa và hoàng tử , rồi chuyện đói ăn, cháy nhà, lụt lội,... Bối cảnh là trường học, nhà trong xóm, bãi tha ma. Dẫn chuyện là cậu bé 15 tuổi tên Thiều. Thiều có chú ruột là chú Đàn, có bạn thân là cô bé Mận. Nhưng nhân vật đáng yêu nhất lại là Tường, em trai Thiều, một cậu bé học không giỏi. Thiều, Tường và những đứa trẻ sống trong cùng một làng, học cùng một trường, có biết bao chuyện chung. Chúng nô đùa, cãi cọ rồi yêu thương nhau, cùng lớn lên theo năm tháng, trải qua bao sự kiện biến cố của cuộc đời.Tác giả vẫn giữ cách kể chuyện bằng chính giọng trong sáng hồn nhiên của trẻ con. 81 chương ngắn là 81 câu chuyện hấp dẫn với nhiều chi tiết thú vị, cảm động, có những tình tiết bất ngờ, từ đó lộ rõ tính cách người. Cuốn sách, vì thế, có sức ám ảnh.",
      },
      {
        name: "Cho tôi xin một vé đi tuổi thơ",
        price: 80000,
        sold: 180,
        quantity: 60,
        pages: 208,
        publishYear: 2008,
        description: "Góc nhìn hóm hỉnh và sâu sắc về thế giới trẻ thơ.",
      },
      {
        name: "Cô gái đến từ hôm qua",
        price: 75000,
        sold: 150,
        quantity: 45,
        pages: 240,
        publishYear: 1990,
        description: "Chuyện tình đầu ngây ngô, trong sáng của thời học sinh.",
      },
      {
        name: "Ngồi khóc trên cây",
        price: 70000,
        sold: 90,
        quantity: 30,
        pages: 220,
        publishYear: 2013,
        description: "Những rung động đầu đời nhẹ nhàng và đầy cảm xúc.",
      },
      {
        name: "Trước vòng chung kết",
        price: 65000,
        sold: 60,
        quantity: 25,
        pages: 180,
        publishYear: 1992,
        description:
          "Những câu chuyện học trò xoay quanh thể thao và tình bạn.",
      },
      {
        name: "Kính vạn hoa",
        price: 60000,
        sold: 300,
        quantity: 100,
        pages: 160,
        publishYear: 1995,
        description:
          "Series truyện thiếu nhi gắn liền với tuổi thơ nhiều thế hệ.",
      },
      {
        name: "Chú bé rắc rối",
        price: 68000,
        sold: 70,
        quantity: 20,
        pages: 190,
        publishYear: 1996,
        description: "Những tình huống nghịch ngợm, hài hước của tuổi học trò.",
      },
      {
        name: "Hạ đỏ",
        price: 72000,
        sold: 55,
        quantity: 18,
        pages: 210,
        publishYear: 1991,
        description: "Mùa hè rực rỡ với những ký ức khó quên của tuổi trẻ.",
      },
      {
        name: "Bong bóng lên trời",
        price: 70000,
        sold: 80,
        quantity: 22,
        pages: 200,
        publishYear: 2009,
        description: "Những suy nghĩ trong trẻo và bay bổng của tuổi thơ.",
      },
      {
        name: "Còn chút gì để nhớ",
        price: 75000,
        sold: 65,
        quantity: 19,
        pages: 250,
        publishYear: 1988,
        description: "Ký ức về Sài Gòn xưa và những mối tình dang dở.",
      },
      {
        name: "Út Quyên và tôi",
        price: 78000,
        sold: 40,
        quantity: 15,
        pages: 230,
        publishYear: 1993,
        description: "Câu chuyện nhẹ nhàng về tình cảm gia đình và tuổi thơ.",
      },
      {
        name: "Bàn có năm chỗ ngồi",
        price: 82000,
        sold: 95,
        quantity: 28,
        pages: 260,
        publishYear: 2006,
        description: "Tình bạn học trò chân thành và đáng nhớ.",
      },
      {
        name: "Trại hoa vàng",
        price: 88000,
        sold: 110,
        quantity: 35,
        pages: 320,
        publishYear: 2014,
        description: "Không gian tuổi thơ đầy mộng mơ và cảm xúc.",
      },
      {
        name: "Đi qua hoa cúc",
        price: 76000,
        sold: 50,
        quantity: 17,
        pages: 240,
        publishYear: 2012,
        description: "Những câu chuyện nhỏ về ký ức và sự trưởng thành.",
      },
    ];

    const author = await Author.findOne({ name: "Nguyễn Nhật Ánh" });
    if (author) {
      books.map(async (item) => {
        await Product.insertOne({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          sold: item.sold,
          authorId: author._id,
          description: item.description,
          pages: item.pages,
          publishYear: item.publishYear,
        });
      });
    }
  } catch (error) {
    console.log("lỗi thêm data: ", error);
  }
};

export default seed;
