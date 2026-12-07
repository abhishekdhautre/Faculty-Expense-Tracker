import db from "../config/db.js";

export const submitSettlement = (req, res) => {
  const { faculty_name, advance_id, total_expense, balance_returned } = req.body;

  const sql = `
    INSERT INTO advance_settlement 
    (faculty_name, advance_id, total_expense, balance_returned)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [faculty_name, advance_id, total_expense, balance_returned], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Settlement form submitted ✔", id: result.insertId });
  });
};

export const getSettlement = (req, res) => {
  db.query("SELECT * FROM advance_settlement", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
};
