import mongoose from "mongoose";

const NewsFeedSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    shortDescription: { type: String },
    fullDescription: { type: String },
    imageUrl: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("NewsFeed", NewsFeedSchema);