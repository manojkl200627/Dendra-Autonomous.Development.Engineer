import express from "express";
import cors from "cors";

import router from "./routes/uploadRoutes.js";
import router2 from "./routes/abcdefg.js";
import connectDB from "./config/dbconnect.js";
import router3 from "./routes/userRoutes.js";
import router4 from "./routes/getFunMid.js";


const app = express();


app.use(cors({
    origin: [
        "http://localhost:4200",
        "https://YOUR-FRONTEND-URL.onrender.com"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
connectDB()



app.use("/new", router);
app.use("/change",router2)
app.use("/user",router3)
app.use("/get",router4)
export default app;