const express = require("express");
const router = express.Router();
const {
  getInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  deleteInstructor,
} = require("../controlers/instructorController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getInstructors)
  .post(verifyToken, verifyAdmin, createInstructor);

router.route("/:id")
  .get(getInstructorById)
  .put(verifyToken, verifyAdmin, updateInstructor)
  .delete(verifyToken, verifyAdmin, deleteInstructor);

module.exports = router;
