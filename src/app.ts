import express from "express";
import "dotenv/config";
import webRoutes from "./routes/web";
import connectDB from "./config/db";
import seed from "./config/seed";

const app = express();
const PORT = process.env.PORT || 8080;

// config static file
app.use(express.static("public"));

// config body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
webRoutes(app);
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
