import express from "express";
import "dotenv/config";
import webRoutes from "./routes/auth";
import connectDB from "./config/db";
import seed from "./config/seed/seedBook";
import cookieParser from "cookie-parser";
import { protectedRoute } from "./middleware/auth";
import cors from "cors";
import userRoutes from "routes/user";

const app = express();
const PORT = process.env.PORT || 8080;

// config static file
app.use(express.static("public"));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
// public route
webRoutes(app);

// middleware
app.use(protectedRoute);

// protected route
userRoutes(app);

connectDB();
// seed();
app.listen(PORT, () => {
  console.log(process.env.ACCESS_TOKEN_SECRET);

  console.log(`Server running on port ${PORT}`);
});
