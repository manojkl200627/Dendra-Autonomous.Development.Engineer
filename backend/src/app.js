import express from "express";
import cors from "cors";
import router from "./routes/uploadRoutes.js";
import router2 from "./routes/abcdefg.js";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/new", router);
app.use("/change",router2)
export default app;