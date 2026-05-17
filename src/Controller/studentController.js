import express from "express";
import { StudentDetail } from "../models/createStudents.js";
export const app = express();
app.use(express.json());

// Create

app.post("/add", async (req, res) => {
  try {
    const { name, rollno, marks, result } = req.body;
    const exit = await StudentDetail.findOne({ rollno });
    if (!name || !rollno || marks === undefined || result === undefined) {
      return res.status(409).json({
        message: "Must fill all fileds!",
        status: false,
      });
    }
    if (exit) {
      return res.status(409).json({
        message: "Student already exits!",
        status: false,
      });
    }
    const newStudent = new StudentDetail({ name, rollno, marks, result });
    await newStudent.save();
    res.status(201).json({
      message: "New Student created successfully ",
      detail: newStudent,
      status: true,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});
