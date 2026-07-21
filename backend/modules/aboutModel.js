const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    aboutTitle: {
      type: String,
      default: "About DJD Club",
    },
    subtitle: {
      type: String,
      default: "Inspiring dancers, building confidence, and creating unforgettable performances.",
    },
    description: {
      type: String,
      default: "DJD Club is a passionate dance academy dedicated to nurturing artistic movement for dancers of all age groups and experience levels. We offer structured training in Hip-Hop, Classical, Contemporary, Freestyle, and Fusion dance styles.",
    },
    vision: {
      type: String,
      default: "To be recognized as a premier international dance institution empowering performers to express themselves on global stages.",
    },
    mission: {
      type: String,
      default: "To inspire every student through dance by offering world-class training, instilling creative discipline, and fostering a supportive community.",
    },
    history: {
      type: String,
      default: "Established in 2016, DJD Club has trained over 500+ dancers and achieved national championship trophies.",
    },
    statistics: [
      {
        number: { type: String, default: "500+" },
        label: { type: String, default: "Active Students" },
        color: { type: String, default: "text-primary" },
      },
      {
        number: { type: String, default: "20+" },
        label: { type: String, default: "Professional Trainers" },
        color: { type: String, default: "text-success" },
      },
      {
        number: { type: String, default: "50+" },
        label: { type: String, default: "Competitions Won" },
        color: { type: String, default: "text-danger" },
      },
      {
        number: { type: String, default: "10+" },
        label: { type: String, default: "Years Experience" },
        color: { type: String, default: "text-warning" },
      },
    ],
    image: {
      type: String,
      default: "/dj.webp",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("About", aboutSchema);
