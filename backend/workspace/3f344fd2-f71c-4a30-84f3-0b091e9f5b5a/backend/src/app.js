import express from "express";
import cors from "cors";
import router from "./routes/uploadRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/new", router);

export default app;