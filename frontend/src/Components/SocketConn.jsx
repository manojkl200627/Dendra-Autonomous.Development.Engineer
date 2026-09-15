import { io } from "socket.io-client";

const socket = io("https://dendra-autonomous-development-engineer.onrender.com", {
    autoConnect: false
});

export default socket;