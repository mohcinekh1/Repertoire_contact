import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import contactRoutes from "./api/routes/contact.routes";
import RelationshipController from "./api/routes/relationship.routes";
import searchRoutes from "./api/routes/search.routes";
import groupRoutes from "./api/routes/group.routes";
import { errorHandler } from "./infra/middlewares/errorHandler";
import { AppError } from "./utils/AppError";

dotenv.config();

const app = express();
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hello World!");
});

app.use("/contacts", contactRoutes);
app.use("/relationships", RelationshipController);
app.use("/search", searchRoutes);
app.use("/groups", groupRoutes);

app.use((req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server!`, 404));
});

app.use(errorHandler);

export default app;
