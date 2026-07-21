import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
const db = new sqlite3.Database(path.join(__dirname, "sales.db"));

app.get("/api/sales", (req, res) => {
 db.all("SELECT * FROM sales ORDER BY order_date DESC", [], (err, rows) => {
 if (err) return res.status(500).json({ error: err.message });
 res.json(rows);
 });
});

app.listen(PORT, () => console.log("Server running on port " + PORT));