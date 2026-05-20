import express from "express";
export const router = express.Router();
import { app } from "../Controller/studentController.js";
import { index } from "../Controller/testController.js";

router.use("/student", app);
router.use("/student",index)
