import express from "express";
import cors from "cors";
import pool from "./db.js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Needed in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "API is running successfully 🚀" });
});

app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email FROM users ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Database query failed:", error);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email",
      [name, email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert failed:", error);
    res.status(500).json({ error: "Insert failed" });
  }
});

// ============================================
// CONTACT FORM ENDPOINTS
// ============================================

// POST - Save contact form submission
app.post("/api/contacts", async (req, res) => {
  try {
    const { name, email, bookingDate } = req.body;

    // Validation
    if (!name || !email || !bookingDate) {
      return res.status(400).json({ 
        success: false, 
        error: "All fields are required" 
      });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        error: "Invalid email format" 
      });
    }

    const result = await pool.query(
      `INSERT INTO contacts (name, email, booking_date) 
       VALUES ($1, $2, $3) 
       RETURNING id, name, email, booking_date, created_at`,
      [name, email, bookingDate]
    );

    res.status(201).json({ 
      success: true, 
      data: result.rows[0],
      message: "Contact saved successfully!" 
    });
  } catch (error) {
    console.error("Contact insert failed:", error);
    res.status(500).json({ 
      success: false, 
      error: "Failed to save contact" 
    });
  }
});

// GET - Fetch all contacts
app.get("/api/contacts", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, booking_date, created_at FROM contacts ORDER BY created_at DESC"
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error("Fetch contacts failed:", error);
    res.status(500).json({ success: false, error: "Failed to fetch contacts" });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
