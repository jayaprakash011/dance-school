const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    salt: {
      type: String,
    },
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
  },
  {
    timestamps: true,
  }
);

// Method to hash password using bcrypt
userSchema.methods.setPassword = function (password) {
  const salt = bcrypt.genSaltSync(10);
  this.password = bcrypt.hashSync(password, salt);
};

// Method to verify password (supports bcrypt and fallback pbkdf2)
userSchema.methods.matchPassword = function (enteredPassword) {
  if (this.salt) {
    const hash = crypto
      .pbkdf2Sync(enteredPassword, this.salt, 1000, 64, "sha512")
      .toString("hex");
    return this.password === hash;
  }
  return bcrypt.compareSync(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);

