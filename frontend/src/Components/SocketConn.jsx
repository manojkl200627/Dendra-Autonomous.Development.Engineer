import { io } from "socket.io-client";

const socket = io("dendra-autonomous-development-engin.vercel.app", {
    autoConnect: false
});

export default socket;