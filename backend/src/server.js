import "./config/env.js";
import { setupSocket } from "./utils/SocketConnect.js";
import http from "http"
import app from "./app.js";

const PORT = process.env.POORT || 4202;
const server = http.createServer(app)
setupSocket(server)
server.listen(PORT, () => {
    console.log(`Running Server @ ${PORT}`);
});