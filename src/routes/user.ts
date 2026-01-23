import { authMeController } from "controllers/user.controller";
// import { getUser, getUserById, updateUser } from "controllers/user.controller";
import express, { Express } from "express";

const routes = express.Router();

const userRoutes = (app: Express) => {
  //user
  routes.get("/users/me", authMeController);
  app.use("/api", routes);
};
export default userRoutes;
