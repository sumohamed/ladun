import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.route.js";
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true })); // connect frontend domain with backend
app.use(express.json()); // convert coming data into json
app.use(cookieParser()); // to save token inside cookies
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);

export default app;
