const Homepage = require("../modules/homepageModel");

// @desc    Get homepage content
// @route   GET /api/homepage
exports.getHomepage = async (req, res) => {
  try {
    let content = await Homepage.findOne();
    if (!content) {
      content = await Homepage.create({});
    }
    res.status(200).json({ success: true, data: content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update homepage content (Admin)
// @route   PUT /api/homepage
exports.updateHomepage = async (req, res) => {
  try {
    let content = await Homepage.findOne();
    if (!content) {
      content = await Homepage.create(req.body);
    } else {
      content = await Homepage.findByIdAndUpdate(content._id, req.body, {
        new: true,
        runValidators: true,
      });
    }
    res.status(200).json({ success: true, message: "Homepage updated successfully", data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
