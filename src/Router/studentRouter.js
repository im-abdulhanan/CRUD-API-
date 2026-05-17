import express from "express";
export const router = express.Router();
import { app } from "../Controller/studentController.js";

router.use("/api", app);
