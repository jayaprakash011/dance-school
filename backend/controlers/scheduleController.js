const Schedule = require("../modules/scheduleModel");

// @desc    Get all schedule slots
// @route   GET /api/schedule
exports.getSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.find().sort({ createdAt: 1 });
    res.status(200).json({ success: true, count: schedule.length, data: schedule });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create schedule slot (Admin)
// @route   POST /api/schedule
exports.createSchedule = async (req, res) => {
  try {
    const item = await Schedule.create(req.body);
    res.status(201).json({ success: true, message: "Schedule item added", data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update schedule slot (Admin)
// @route   PUT /api/schedule/:id
exports.updateSchedule = async (req, res) => {
  try {
    const item = await Schedule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ success: false, message: "Schedule item not found" });
    }
    res.status(200).json({ success: true, message: "Schedule item updated", data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete schedule slot (Admin)
// @route   DELETE /api/schedule/:id
exports.deleteSchedule = async (req, res) => {
  try {
    const item = await Schedule.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Schedule item not found" });
    }
    res.status(200).json({ success: true, message: "Schedule item deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
