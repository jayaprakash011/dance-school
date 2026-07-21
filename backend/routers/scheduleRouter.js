const express = require("express");
const router = express.Router();
const {
  getSchedule,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} = require("../controlers/scheduleController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getSchedule)
  .post(verifyToken, verifyAdmin, createSchedule);

router.route("/:id")
  .put(verifyToken, verifyAdmin, updateSchedule)
  .delete(verifyToken, verifyAdmin, deleteSchedule);

module.exports = router;
