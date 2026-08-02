import express from "express";
import cors from "cors";
import appRoute from "./routes/uploadRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/new", appRoute);

export default app;