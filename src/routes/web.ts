import { getUser, getUserById, updateUser } from "controllers/user.controller";
import express, { Express } from "express";

const routes = express.Router();

const webRoutes = (app: Express) => {
  routes.get("/user", getUser);
  routes.get("/user/:id", getUserById);
  routes.put("/user/:id", updateUser);

  app.use("/api", routes);
};
export default webRoutes;
