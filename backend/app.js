
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./src/routes/userroutes.js";
import taskRoutes from "./src/routes/taskroutes.js";
import mongoose from "mongoose";

dotenv.config();

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", userRoutes);
app.use("/api/tasks", taskRoutes);

// Server Check
app.get("/", (req, res) => {
    res.send("Backend Server is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
