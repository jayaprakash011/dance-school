const express = require("express");
const router = express.Router();
const {
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
} = require("../controlers/danceClassController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getClasses)
  .post(verifyToken, verifyAdmin, createClass);

router.route("/:id")
  .get(getClassById)
  .put(verifyToken, verifyAdmin, updateClass)
  .delete(verifyToken, verifyAdmin, deleteClass);

module.exports = router;

