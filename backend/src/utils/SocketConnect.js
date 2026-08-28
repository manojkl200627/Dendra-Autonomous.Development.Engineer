import { Server } from "socket.io";

let io;

export function setupSocket(server) {

    io = new Server(server, {
        cors: {
            origin: "http://localhost:4200",
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {

        console.log("Client connected:", socket.id);

        socket.on("disconnect", () => {
            console.log("Client disconnected");
        });

    });
}

export function getIO() {
    return io;
}