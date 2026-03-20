const jwt = require("jsonwebtoken");

// Dummy user
const user = {
  id: "1",
  username: "admin",
  password: "12345" // plain password for simplicity
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  if (username !== user.username || password !== user.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET || "change_this_secret",
    { expiresIn: "1h" }
  );

  res.json({ token });
};
