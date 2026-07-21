const Gallery = require("../modules/galleryModel");

// @desc    Get all gallery media
// @route   GET /api/gallery
exports.getGallery = async (req, res) => {
  try {
    const media = await Gallery.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: media.length, data: media });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload media item (Admin)
// @route   POST /api/gallery
exports.addGalleryMedia = async (req, res) => {
  try {
    const item = await Gallery.create(req.body);
    res.status(201).json({ success: true, message: "Media added to gallery", data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete media item (Admin)
// @route   DELETE /api/gallery/:id
exports.deleteGalleryMedia = async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Media item not found" });
    }
    res.status(200).json({ success: true, message: "Media item deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
