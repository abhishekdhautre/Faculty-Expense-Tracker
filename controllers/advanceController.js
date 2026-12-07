import db from "../config/db.js";

export const submitAdvance = (req, res) => {
  const { faculty_name, purpose, amount_requested, date_required } = req.body;

  const sql = `
    INSERT INTO application_for_advance 
    (faculty_name, purpose, amount_requested, date_required)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [faculty_name, purpose, amount_requested, date_required], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    res.json({ message: "Advance form submitted ✔", id: result.insertId });
  });
};

export const getAdvance = (req, res) => {
  db.query("SELECT * FROM application_for_advance", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
};
