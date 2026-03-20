const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");

// Hardcoded user (for testing)
const USER = {
  username: "admin",
  password: "12345", // In real apps, never store plain passwords
};

// POST /api/login
router.post(
  "/login",
  [
    body("username").notEmpty().withMessage("Username is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    if (username === USER.username && password === USER.password) {
      const token = jwt.sign(
        { username },
        process.env.JWT_SECRET || "change_this_secret",
        { expiresIn: "1h" }
      );
      return res.json({ token });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  }
);

module.exports = router;
