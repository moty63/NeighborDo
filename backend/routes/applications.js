import express from "express";
import db from "../config/db.js";

const router = express.Router();

//lekerdezes
router.get("/", async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM applications");
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//post
router.post("/", async (req, res) => {
  try {
    const { job_id, diak_id } = req.body;
    const [result] = await db.query(
      "INSERT INTO applications (job_id, diak_id) VALUES (?, ?)",
      [job_id, diak_id]
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

//jelentkezo elfogadasa es tobbi elutasitasa majd kesobb

export default router;