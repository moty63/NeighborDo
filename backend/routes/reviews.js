import express from "express";
import db from "../config/db.js";

const router = express.Router();

//lekeres
router.get("/", async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM reviews");
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//post
router.post("/", async (req, res) => {
  try {
    const { job_id, kuldo_id, fogado_id, pontszam, szoveg } = req.body;
    const [result] = await db.query(
      "INSERT INTO reviews (job_id, kuldo_id, fogado_id, pontszam, szoveg) VALUES (?, ?, ?, ?, ?)",
      [job_id, kuldo_id, fogado_id, pontszam, szoveg]
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;