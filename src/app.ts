import express from "express";
import "dotenv/config";
import webRoutes from "./routes/web";

const app = express();

//config static file
app.use(express.static("public"));

//config req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// config routes
webRoutes(app);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`My app is running on ${PORT}`);
});
