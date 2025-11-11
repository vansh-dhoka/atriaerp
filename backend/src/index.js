import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import tallyRoutes from "./routes/tally.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("AtriaERP backend running."));
app.use("/api/tally", tallyRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
