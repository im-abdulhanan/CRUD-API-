import mongoose from "mongoose";
const Students_10th = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  rollno: {
    type: Number,
    unique: true,
    required: true,
  },
  marks: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  result: {
    type: String,
    enum: ["Pass", "Fail"],
  },
  createdit: {
    type: Date,
    default: Date.now,
  },
});

export const StudentDetail = mongoose.model("10-Students", Students_10th);
