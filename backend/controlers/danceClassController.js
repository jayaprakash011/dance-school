const DanceClass = require("../modules/danceClassModel");

// @desc    Get all dance classes
// @route   GET /api/classes
exports.getClasses = async (req, res) => {
  try {
    const classes = await DanceClass.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: classes.length, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single dance class
// @route   GET /api/classes/:id
exports.getClassById = async (req, res) => {
  try {
    const danceClass = await DanceClass.findById(req.params.id);
    if (!danceClass) {
      return res.status(404).json({ success: false, message: "Class not found" });
    }
    res.status(200).json({ success: true, data: danceClass });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new dance class
// @route   POST /api/classes
exports.createClass = async (req, res) => {
  try {
    const danceClass = await DanceClass.create(req.body);
    res.status(201).json({ success: true, data: danceClass });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update dance class
// @route   PUT /api/classes/:id
exports.updateClass = async (req, res) => {
  try {
    const danceClass = await DanceClass.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!danceClass) {
      return res.status(404).json({ success: false, message: "Class not found" });
    }
    res.status(200).json({ success: true, data: danceClass });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete dance class
// @route   DELETE /api/classes/:id
exports.deleteClass = async (req, res) => {
  try {
    const danceClass = await DanceClass.findByIdAndDelete(req.params.id);
    if (!danceClass) {
      return res.status(404).json({ success: false, message: "Class not found" });
    }
    res.status(200).json({ success: true, message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
