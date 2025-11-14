// // // bacend // routes/ auth.js
// import express from "express";
// import pool from "../db.js"; // 👈 correct import
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const router = express.Router();

// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     console.log("Incoming register request:", req.body);

//     // Check if user already exists
//     const existingUser = await pool.query(
//       "SELECT * FROM users WHERE email = $1",
//       [email]
//     );

//     if (existingUser.rows.length > 0) {
//       return res.status(400).json({ error: "User already exists" });
//     }

//     // Hash password
//     const hashed = await bcrypt.hash(password, 10);

//     // Insert new user
//     const result = await pool.query(
//       `INSERT INTO users (name, email, password)
//        VALUES ($1, $2, $3)
//        RETURNING id, name, email`,
//       [name, email, hashed]
//     );

//     const user = result.rows[0];

//     // Generate JWT token
//     const token = jwt.sign(user, process.env.JWT_SECRET || "secret", {
//       expiresIn: "7d",
//     });

//     res.json({ token });
//   } catch (err) {
//     console.error("REGISTER ERROR:", err);
//     res.status(500).json({ error: "Server error", details: err.message });
//   }
// });

// export default router;

// backend/routes/auth.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db.js";

const router = express.Router();

// 🔹 Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await pool.query("SELECT id FROM users WHERE email=$1", [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, hashed]
    );

    res.status(201).json({ message: "Registration successful", user: result.rows[0] });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// 🔹 Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    if (result.rows.length === 0) return res.status(400).json({ error: "User not found" });

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET || "supersecret",
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;
