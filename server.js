require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' })); // allow large JSON (for images)

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Mahesh@7846',
  database: process.env.DB_NAME || 'part_details',
  port: process.env.DB_PORT || 3307
});

// Get all parts
app.get('/parts', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM parts');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new part
app.post('/parts', async (req, res) => {
  try {
    const part = req.body;
    const keys = Object.keys(part).join(', ');
    const placeholders = Object.keys(part).map(() => '?').join(', ');
    const values = Object.values(part);
    const sql = `INSERT INTO parts (${keys}) VALUES (${placeholders})`;
    const [result] = await pool.query(sql, values);
    res.json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update part
app.put('/parts/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const part = req.body;
    const updates = Object.keys(part).map(key => `${key} = ?`).join(', ');
    const values = Object.values(part);
    values.push(id);
    const sql = `UPDATE parts SET ${updates} WHERE id = ?`;
    await pool.query(sql, values);
    res.json({ message: 'Part updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete part
app.delete('/parts/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await pool.query('DELETE FROM parts WHERE id = ?', [id]);
    res.json({ message: 'Part deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
