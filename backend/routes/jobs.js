import express from "express";
import db from "../config/db.js";

const router = express.Router();

//lekeres
router.get("/", async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM jobs WHERE statusz = 'Nyitott'");
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//post
router.post("/", async (req, res) => {
  try {
    const { megbizo_id, cim, leiras, kategoria, dijazas, hatarido, helyszin } = req.body;
    const [result] = await db.query(
      "INSERT INTO jobs (megbizo_id, cim, leiras, kategoria, dijazas, hatarido, helyszin) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [megbizo_id, cim, leiras, kategoria, dijazas, hatarido, helyszin]
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// munka leigazolasa + egyenleg novelese kell meg

export default router;