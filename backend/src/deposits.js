import { Router } from "express";
import { db } from "./db.js";
import { requireAuth } from "./auth.js";

export const deposits = Router();
deposits.use(requireAuth); // semua route di bawah ini wajib login

// Harga per kg ditentukan SERVER, bukan klien
const PRICES = {
  plastik: 3000,
  kertas: 2000,
  logam: 6000,
  kaca: 1000,
  elektronik: 8000,
};

function input(body = {}) {
  const type = String(body.waste_type ?? "");
  let weight = Number(body.weight);
  if (!Object.hasOwn(PRICES, type) || !Number.isFinite(weight)) return null;
  weight = Math.round(weight * 100) / 100;
  if (weight <= 0 || weight > 1000) return null;
  const total = Math.round(weight * PRICES[type]);
  return [type, weight, total];
}

const fmt = (row) => row && { ...row, weight: Number(row.weight) };

async function find(id, userId) {
  const [rows] = await db.execute(
    "SELECT * FROM deposits WHERE id=? AND user_id=?", [id, userId]
  );
  return fmt(rows[0]);
}

deposits.get("/", async (req, res) => {
  const [rows] = await db.execute(
    "SELECT * FROM deposits WHERE user_id=? ORDER BY id DESC",
    [req.userId]
  );
  res.json(rows.map(fmt));
});

deposits.get("/:id", async (req, res) => {
  const row = await find(req.params.id, req.userId);
  if (!row) return res.status(404).json({ message: "Setoran tidak ada" });
  res.json(row);
});

deposits.post("/", async (req, res) => {
  const data = input(req.body);
  if (!data) return res.status(400).json({ message: "Data tidak valid" });
  const [result] = await db.execute(
    `INSERT INTO deposits (user_id,waste_type,weight,total,deposit_date)
     VALUES (?,?,?,?,CURDATE())`, [req.userId, ...data]
  );
  res.status(201).json(await find(result.insertId, req.userId));
});

deposits.put("/:id", async (req, res) => {
  const data = input(req.body);
  if (!data) return res.status(400).json({ message: "Data tidak valid" });
  const [result] = await db.execute(
    `UPDATE deposits SET waste_type=?,weight=?,total=?
     WHERE id=? AND user_id=?`,
    [...data, req.params.id, req.userId]
  );
  if (!result.affectedRows) {
    return res.status(404).json({ message: "Setoran tidak ada" });
  }
  res.json(await find(req.params.id, req.userId));
});

deposits.delete("/:id", async (req, res) => {
  const [result] = await db.execute(
    "DELETE FROM deposits WHERE id=? AND user_id=?",
    [req.params.id, req.userId]
  );
  if (!result.affectedRows) {
    return res.status(404).json({ message: "Setoran tidak ada" });
  }
  res.json({ message: "Setoran dihapus" });
});