const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
  getAllUsers,
} = require("../controlers/authController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", verifyToken, getMe);
router.get("/users", verifyToken, verifyAdmin, getAllUsers);

module.exports = router;

