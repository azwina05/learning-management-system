const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register API
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      message: "User Registered Successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration Failed",
      error: error.message
    });
  }
});

// Login API
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (user) {
      res.json({
        message: "Login Successful",
        user
      });
    } else {
      res.status(400).json({
        message: "Invalid email or password"
      });
    }

  } catch (error) {
    res.status(500).json({
      message: "Login Failed",
      error: error.message
    });
  }
});

// Export (must be last line)
module.exports = router;