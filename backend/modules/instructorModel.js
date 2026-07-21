const mongoose = require("mongoose");

const instructorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Instructor name is required"],
      trim: true,
    },
    photo: {
      type: String,
      default: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400",
    },
    experience: {
      type: String,
      default: "5+ Years",
    },
    designation: {
      type: String,
      default: "Master Choreographer",
    },
    specialization: {
      type: String,
      default: "Hip-Hop & Urban",
    },
    biography: {
      type: String,
      default: "",
    },
    socialLinks: {
      instagram: { type: String, default: "" },
      facebook: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Instructor", instructorSchema);
