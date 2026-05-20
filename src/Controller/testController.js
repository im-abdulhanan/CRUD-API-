import express from "express";
import { StudentDetail } from "../models/createStudents.js";

export const index = express();
index.use(express.json());

//create
index.post("/test", async (req, res) => {
  try {
    const { name, rollno, marks, result } = req.body;
    const isExit = await StudentDetail.findOne({ rollno });
    if (
      (!name,
      !rollno,
      !marks,
      !result || name === undefined,
      rollno === undefined,
      marks === undefined,
      result === undefined)
    ) {
      res.status(400).json({
        message: "check some fileds are empty or fileds are required to fill !",
        success: false,
      });
    }
    if (isExit) {
      return res.status(401).json({
        message: "Student already exits !",
        success: false,
      });
    }
    const newUpdatedStudent = new StudentDetail({
      name,
      rollno,
      marks,
      result,
    });
    await newUpdatedStudent.save();
    res.status(201).json({
      message: "Student created ",
      detail: newUpdatedStudent,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//read
index.get("/test/all", async (req, res) => {
  try {
    const exit = await StudentDetail.find();
    res.status(200).json({
      message: "Ok",
      detail: exit,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
});

//read by rollno
index.get("/test/:rollno", async (req, res) => {
  try {
    const { rollno } = req.params;
    const exit = await StudentDetail.findOne({ rollno });
    if (!exit) {
      return res.status(400).json({
        message: "Student not found!",
        success: false,
      });
    }
    res.status(200).json({
      message: "Below is students records",
      detail: exit,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//update
index.put("/test/update", async (req, res) => {
  try {
    const { name, rollno, marks, result } = req.body;
    const check = await StudentDetail.findOne({ rollno });
    if (!check) {
      return res.status(400).json({
        message: "student not found",
        success: false,
      });
    }
    check.name = name;
    check.rollno = rollno;
    check.marks = marks;
    check.result = result;

    const newCheck = await check.save();
    res.status(200).json({
      message: "Student updated successfully",
      detail: newCheck,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//Delete
index.delete("/test/delete/:rollno", async (req, res) => {
  try {
    const { rollno } = req.params;
    const checkRollno = await StudentDetail.findOneAndDelete({ rollno });
    if (!checkRollno) {
      return res.status(400).json({
        message: "no student found to delete",
        success: false,
      });
    }
    res.status(200).json({
      message: "Student deleted successfully",
      detail: checkRollno,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: `someting is fishi ${error.message}`,
      success: false,
    });
  }
});
