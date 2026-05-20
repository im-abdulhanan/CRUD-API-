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

//Read all
app.get("/get/all", async (req, res) => {
  try {
    const exit = await StudentDetail.find();
    res.status(200).json({
      message: exit,
      status: true,
    });
  } catch (error) {
    res.status(409).json({
      message: error.message,
      status: false,
    });
  }
});
//Read by rollno
app.get("/get/:rollno", async (req, res) => {
  try {
    const { rollno } = req.params;
    const exit = await StudentDetail.findOne({ rollno });
    if (!exit) {
      return res.status(404).json({
        message: "No student found!",
        status: false,
      });
    }
    res.status(200).json({
      message: exit,
      status: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      status: false,
    });
  }
});

//Update
app.put("/update", async (req, res) => {
  const { name, rollno, marks, result } = req.body;
  const exit = await StudentDetail.findOne({ rollno });
  if (!exit) {
    return res.status(404).json({
      message: "Sorry! the student which you are updating, is not found",
      status: false,
    });
  }
  exit.name = name;
  exit.rollno = rollno;
  exit.marks = marks;
  exit.result = result;
  const updateStudent = await exit.save();

  res.status(201).json({
    message: "Student updated successfully",
    details: updateStudent,
    status: true,
  });
});

//Delete
app.delete("/delete/:rollno", async (req, res) => {
  try {
    const { rollno } = req.params;
    const exit = await StudentDetail.findOneAndDelete({ rollno });

    if (!exit) {
      return res.status(404).json({
        message: "Student not found!",
        status: false,
      });
    }
    res.status(200).json({
      message: "student deleted successfully",
      detail: exit,
      status: true,
    });
  } catch (error) {
    res.status(501).json({
      message: error.message,
      status: false,
    });
  }
});
