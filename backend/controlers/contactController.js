const Contact = require("../modules/contactModel");

// @desc    Get contact details
// @route   GET /api/contact
exports.getContact = async (req, res) => {
  try {
    let content = await Contact.findOne();
    if (!content) {
      content = await Contact.create({});
    }
    res.status(200).json({ success: true, data: content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update contact details (Admin)
// @route   PUT /api/contact
exports.updateContact = async (req, res) => {
  try {
    let content = await Contact.findOne();
    if (!content) {
      content = await Contact.create(req.body);
    } else {
      content = await Contact.findByIdAndUpdate(content._id, req.body, {
        new: true,
        runValidators: true,
      });
    }
    res.status(200).json({ success: true, message: "Contact details updated successfully", data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
