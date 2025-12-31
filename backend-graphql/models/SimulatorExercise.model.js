import mongoose from "mongoose";

const ExerciseItemSchema = new mongoose.Schema({
  exNo: String,
  exercise: String,
  duration: String,
  startTimeIST: String,
  endTimeIST: String,
  startTimeUTC: String,
  endTimeUTC: String,
  totalHrs: String,
  progHrs: String,
});

const SimulatorLogSchema = new mongoose.Schema(
  {
    userId: String,
    userEmail: String,
    type: {
      type: String,
      enum: ["small", "medium"],
      required: true,
    },
    exercises: [ExerciseItemSchema],
  },
  { timestamps: true }
);

export default mongoose.model("SimulatorLog", SimulatorLogSchema);
