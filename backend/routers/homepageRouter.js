const express = require("express");
const router = express.Router();
const {
  getHomepage,
  updateHomepage,
} = require("../controlers/homepageController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getHomepage)
  .put(verifyToken, verifyAdmin, updateHomepage);

module.exports = router;
