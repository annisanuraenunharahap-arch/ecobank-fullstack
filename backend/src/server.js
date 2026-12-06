import "dotenv/config";
import express from "express";
import cors from "cors";
import { db } from "./db.js";
import { auth } from "./auth.js";
import { deposits } from "./deposits.js";

const app = express();
app.use(cors()); // khusus praktikum lokal
app.use(express.json({ limit: "64kb" }));

app.get("/health", async (req, res) => {
  await db.query("SELECT 1");
  res.json({ status: "ok" });
});

app.use("/api/auth", auth);
app.use("/api/deposits", deposits);

app.use((req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status === 400 ? 400 : 500)
    .json({ message: "Request gagal" });
});

app.listen(Number(process.env.PORT || 3000), "0.0.0.0", () => {
  console.log("EcoBank API aktif");
});