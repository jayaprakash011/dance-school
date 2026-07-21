const jwt = require("jsonwebtoken");
const User = require("../modules/userModel");

exports.verifyToken = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No authentication token provided.",
      });
    }

    const secret = process.env.JWT_SECRET || "djd_dance_club_secret_jwt_token_key_2026";
    const decoded = jwt.verify(token, secret);

    const user = await User.findById(decoded.id).select("-password -salt");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account associated with token no longer exists.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

exports.verifyAdmin = (req, res, next) => {
  if (req.user && req.user.role === "Admin") {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: "Forbidden. Admin privileges are required to perform this action.",
    });
  }
};
