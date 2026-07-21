const express = require("express");
const router = express.Router();
const {
  getContact,
  updateContact,
} = require("../controlers/contactController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getContact)
  .put(verifyToken, verifyAdmin, updateContact);

module.exports = router;
