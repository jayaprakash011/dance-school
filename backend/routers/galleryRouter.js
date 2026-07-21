const express = require("express");
const router = express.Router();
const {
  getGallery,
  addGalleryMedia,
  deleteGalleryMedia,
} = require("../controlers/galleryController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getGallery)
  .post(verifyToken, verifyAdmin, addGalleryMedia);

router.route("/:id")
  .delete(verifyToken, verifyAdmin, deleteGalleryMedia);

module.exports = router;
