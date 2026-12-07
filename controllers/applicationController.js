import db from "../config/db.js";

export const submitApplication = (req, res) => {
  console.log(" RECEIVED APPLICATION:", req.body);

  const {
    name,
    department,
    amount,
    purpose,
    justification,
    expected_settlement
  } = req.body;

  
  if (!name || !department || !amount || !purpose || !expected_settlement) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const sql = `
    INSERT INTO application_for_advance 
    (faculty_name, department, purpose, justification, amount_requested, date_required)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      department,
      purpose,
      justification,
      amount,
      expected_settlement
    ],
    (err, result) => {
      if (err) {
        console.log(" MYSQL ERROR:", err);
        return res.status(500).json({ error: "Database insert failed" });
      }

      res.json({
        message: "Application saved successfully",
        id: result.insertId,
      });
    }
  );
};
