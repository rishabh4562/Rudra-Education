const connection = require("./connection.js");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());              // Allow frontend requests
app.use(express.json());

app.post("/api/posts", (req, res) => {

  const { name, email, password, phone, grade_level } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const sql = `
    INSERT INTO user 
    (name, email, password, phone, grade_level) 
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [name, email, password, phone, grade_level];

  connection.query(sql, values, (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "User created successfully",
      userId: result.insertId
    });
  });

});
app.post("/api/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM user WHERE email = ?";

  connection.query(sql, [email], async (err, result) => {

    if (result.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = result[0];

    if (user.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // ✅ Send extra user data
    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        grade_level: user.grade_level
      }
    });
  });
});
app.listen(5500, () => {
  console.log("Server running on port 5500");
});