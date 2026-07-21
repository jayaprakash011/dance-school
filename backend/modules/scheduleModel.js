const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      required: [true, "Day is required"],
    },
    style: {
      type: String,
      required: [true, "Dance style is required"],
    },
    time: {
      type: String,
      required: [true, "Time slot is required"],
    },
    instructor: {
      type: String,
      required: [true, "Instructor name is required"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Schedule", scheduleSchema);
