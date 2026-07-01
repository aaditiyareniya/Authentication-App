import { app } from "./app.js";
import { connectDB } from "./config/database.js";
import { config_ENV } from "./config/config.js";

connectDB()
    .then(async () => {
        app.listen(config_ENV.PORT, () => {
            console.log(`server running on port: ${config_ENV.PORT}`);
        })
    }).catch((error) => {
        console.log(`server failed: ${error.message}`);
    })