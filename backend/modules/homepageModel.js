const mongoose = require("mongoose");

const homepageSchema = new mongoose.Schema(
  {
    heroBadge: {
      type: String,
      default: "🔥 Join the Elite Dance Community",
    },
    heroTitle: {
      type: String,
      default: "Dance With Passion & Flair",
    },
    heroSubtitle: {
      type: String,
      default: "Welcome to DJD Club. Master Hip-Hop, Classical, Contemporary, and Freestyle from certified, award-winning instructors.",
    },
    heroButtonText: {
      type: String,
      default: "Join Now",
    },
    heroButtonLink: {
      type: String,
      default: "/sign",
    },
    heroSecondaryButtonText: {
      type: String,
      default: "Explore Club",
    },
    heroSecondaryButtonLink: {
      type: String,
      default: "/about",
    },
    heroBgImage: {
      type: String,
      default: "/dance.png",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Homepage", homepageSchema);
