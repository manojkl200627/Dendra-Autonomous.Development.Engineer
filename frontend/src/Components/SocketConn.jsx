import { io } from "socket.io-client";

const back_uri1 = import.meta.env.VITE_BACK_URI

const socket = io(back_uri1, {
    autoConnect: false
});

export default socket;