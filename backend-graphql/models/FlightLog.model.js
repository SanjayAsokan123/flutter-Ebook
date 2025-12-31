import mongoose from "mongoose";

const FlightLogSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // Firebase UID
    userEmail: { type: String, required: true },

    aircraft: { type: String },
    duration: { type: Number }, // hours
    location: { type: String },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("FlightLog", FlightLogSchema);
