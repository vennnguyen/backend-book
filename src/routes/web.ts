import {
  signInController,
  signOutController,
  signUpController,
} from "controllers/auth.controller";
import { getProduct } from "controllers/product.controller";
import { getUser, getUserById, updateUser } from "controllers/user.controller";
import express, { Express } from "express";

const routes = express.Router();

const webRoutes = (app: Express) => {
  routes.post("/sign-up", signUpController);
  routes.post("/sign-in", signInController);
  routes.post("/sign-out", signOutController);

  //product
  routes.get("/product", getProduct);
  app.use("/api", routes);
};
export default webRoutes;
