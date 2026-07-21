const About = require("../modules/aboutModel");

// @desc    Get About page content
// @route   GET /api/about
exports.getAbout = async (req, res) => {
  try {
    let content = await About.findOne();
    if (!content) {
      content = await About.create({});
    }
    res.status(200).json({ success: true, data: content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update About page content (Admin)
// @route   PUT /api/about
exports.updateAbout = async (req, res) => {
  try {
    let content = await About.findOne();
    if (!content) {
      content = await About.create(req.body);
    } else {
      content = await About.findByIdAndUpdate(content._id, req.body, {
        new: true,
        runValidators: true,
      });
    }
    res.status(200).json({ success: true, message: "About page content updated successfully", data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
