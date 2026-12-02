import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import usersRouter from "./routes/users.js";
import jobsRouter from "./routes/jobs.js";
import applicationsRouter from "./routes/applications.js";
import reviewsRouter from "./routes/reviews.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/jobs", jobsRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/reviews", reviewsRouter);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});