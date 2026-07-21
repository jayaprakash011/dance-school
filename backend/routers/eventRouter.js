const express = require("express");
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controlers/eventController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getEvents)
  .post(verifyToken, verifyAdmin, createEvent);

router.route("/:id")
  .get(getEventById)
  .put(verifyToken, verifyAdmin, updateEvent)
  .delete(verifyToken, verifyAdmin, deleteEvent);

module.exports = router;
