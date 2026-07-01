import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { authRouter } from "./routes/auth.route.js";
import { config_ENV } from "./config/config.js";

export const app = express();

app.use(
    cors({
        origin: config_ENV.CLIENT_URI,
        credentials: true
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: "Too Many requests. Pleae try again later."
    }
}) 

app.get("/", (req,res) => {
    res.status(200).json({
        success: true,
        message: "Authentication API is running"
    })
});

app.use("/api/auth", authLimiter, authRouter);

// app.use(errorMiddleware);
