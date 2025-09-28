import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/todos", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM todos ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/todos", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });

  try {
    const [result] = await pool.execute(
      "INSERT INTO todos (title) VALUES (?)",
      [title]
    );
    const inserted = {
      id: result.insertId,
      title,
      done: 0,
      created_at: new Date(),
    };
    res.status(201).json(inserted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.put("/todos/:id", async (req, res) => {
  const id = req.params.id;
  const { done } = req.body;

  try {
    await pool.execute("UPDATE todos SET done = ? WHERE id = ?", [
      done ? 1 : 0,
      id,
    ]);
    const [rows] = await pool.query("SELECT * FROM todos WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.delete("/todos/:id", async (req, res) => {
  const id = req.params.id;
  try {
    await pool.execute("DELETE FROM todos WHERE id = ?", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

const PORT = process.env.PORT || 8800;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
