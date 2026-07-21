const express = require("express");
const router = express.Router();
const {
  getAbout,
  updateAbout,
} = require("../controlers/aboutController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getAbout)
  .put(verifyToken, verifyAdmin, updateAbout);

module.exports = router;
