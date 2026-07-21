const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      default: "+91 98765 43210",
    },
    email: {
      type: String,
      default: "contact@djdclub.com",
    },
    address: {
      type: String,
      default: "123 Dance Avenue, Performing Arts District, Metro City, 110001",
    },
    googleMapsUrl: {
      type: String,
      default: "https://maps.google.com",
    },
    socialLinks: {
      instagram: { type: String, default: "https://instagram.com" },
      facebook: { type: String, default: "https://facebook.com" },
      twitter: { type: String, default: "https://twitter.com" },
      youtube: { type: String, default: "https://youtube.com" },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);
