const Instructor = require("../modules/instructorModel");

// @desc    Get all instructors
// @route   GET /api/instructors
exports.getInstructors = async (req, res) => {
  try {
    const instructors = await Instructor.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: instructors.length, data: instructors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single instructor
// @route   GET /api/instructors/:id
exports.getInstructorById = async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id);
    if (!instructor) {
      return res.status(404).json({ success: false, message: "Instructor not found" });
    }
    res.status(200).json({ success: true, data: instructor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new instructor (Admin)
// @route   POST /api/instructors
exports.createInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.create(req.body);
    res.status(201).json({ success: true, message: "Instructor created successfully", data: instructor });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update instructor (Admin)
// @route   PUT /api/instructors/:id
exports.updateInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!instructor) {
      return res.status(404).json({ success: false, message: "Instructor not found" });
    }
    res.status(200).json({ success: true, message: "Instructor updated successfully", data: instructor });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete instructor (Admin)
// @route   DELETE /api/instructors/:id
exports.deleteInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findByIdAndDelete(req.params.id);
    if (!instructor) {
      return res.status(404).json({ success: false, message: "Instructor not found" });
    }
    res.status(200).json({ success: true, message: "Instructor deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
