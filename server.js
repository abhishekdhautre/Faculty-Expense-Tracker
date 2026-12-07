// server.js
import express from "express";
import cors from "cors";
import db from "./config/db.js";

import advanceRoutes from "./routes/advanceRoutes.js";
import settlementRoutes from "./routes/settlementRoutes.js";
import reimbursementRoutes from "./routes/reimbursementRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/advance", advanceRoutes);            // Application for Advance
app.use("/api/settlement", settlementRoutes);      // Advance Settlement
app.use("/api/reimbursement", reimbursementRoutes);// Reimbursement
app.use("/api/application", applicationRoutes);    // New Application Module (working)


app.get("/", (req, res) => {
  res.send("Faculty Expense Backend Running ✔");
});


const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);

  db.connect((err) => {
    if (err) {
      console.log("MySQL Connection Failed ", err);
      return;
    }
    console.log("MySQL Connected ✔");
  });
});
