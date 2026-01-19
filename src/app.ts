import express from "express";
import "dotenv/config";
import webRoutes from "./routes/web";
import connectDB from "./config/db";
import seed from "./config/seed/seedBook";
import cookieParser from "cookie-parser";
import { protectedRoute } from "./middleware/auth";

const app = express();
const PORT = process.env.PORT || 8080;

// config static file
app.use(express.static("public"));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// public route
webRoutes(app);
//protected route
app.use(protectedRoute);

//đặt các route sau để chạy middleware trước

connectDB();
// seed();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
