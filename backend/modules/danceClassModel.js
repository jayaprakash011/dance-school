const mongoose = require("mongoose");

const danceClassSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Class title is required"],
      trim: true,
    },
    category: {
      type: String,
      default: "Hip-Hop",
      trim: true,
    },
    instructor: {
      type: String,
      required: [true, "Instructor name is required"],
      trim: true,
    },
    style: {
      type: String,
      default: "General",
      trim: true,
    },
    duration: {
      type: String,
      default: "60 mins",
    },
    ageGroup: {
      type: String,
      default: "All Ages",
    },
    schedule: {
      type: String,
      required: [true, "Schedule timing is required"],
    },
    fee: {
      type: Number,
      required: [true, "Class fee is required"],
      min: 0,
    },
    description: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "/sty1.png",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DanceClass", danceClassSchema);

