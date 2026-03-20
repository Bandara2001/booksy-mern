// scripts/generateToken.js
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET || "change_this_secret";

const payload = {
  userId: "test-admin",
  role: "admin",
  iat: Math.floor(Date.now() / 1000),
};

const token = jwt.sign(payload, secret, { expiresIn: "7d" });
console.log("Bearer " + token);
