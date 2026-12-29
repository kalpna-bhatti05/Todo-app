import express from "express";
import { taskUser, getUser,deleteTask, updateTask } from "../controllers/taskcontroller.js";

const router = express.Router();

router.post("/add", taskUser);
router.get("/get", getUser);
router.delete("/delete/:id", deleteTask);
router.put("/update/:id", updateTask);
export default router;