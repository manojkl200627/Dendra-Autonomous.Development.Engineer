import "./config/env.js";

import app from "./app.js";

const PORT = process.env.POORT || 4202;

app.listen(PORT, () => {
    console.log(`Running Server @ ${PORT}`);
});