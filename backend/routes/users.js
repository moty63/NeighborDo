import express from "express";
import db from "../config/db.js";

const router = express.Router();

//regizst
router.post("/register", async (req, res) => {
  try {
    const { nev, email, jelszo_hash, telefonszam, helyszin, szerepkor } = req.body;
    const [result] = await db.query(
      "INSERT INTO users (nev, email, jelszo_hash, telefonszam, helyszin, szerepkor) VALUES (?, ?, ?, ?, ?, ?)",
      [nev, email, jelszo_hash, telefonszam, helyszin, szerepkor]
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});


//login
router.post("/login", async (req, res) => {
  try {
    const { email, jelszo_hash } = req.body;
    const [rows] = await db.query("SELECT * FROM users WHERE email = ? AND jelszo_hash = ?", [
      email,
      jelszo_hash,
    ]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "Hibás belépés" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// profil szerkesztes es ertekelesek listazasa kell meg majd valamikro

export default router;