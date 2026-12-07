import db from "../config/db.js";

export const submitReimbursement = (req, res) => {
  const { faculty_name, description, total_amount } = req.body;

  const sql = `
    INSERT INTO reimbursement_expenses
    (faculty_name, description, total_amount)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [faculty_name, description, total_amount], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    res.json({ message: "Reimbursement submitted ✔", id: result.insertId });
  });
};

export const getReimbursement = (req, res) => {
  db.query("SELECT * FROM reimbursement_expenses", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
};
