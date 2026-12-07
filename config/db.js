import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",     
  password: "Abhi@sql03",  
  database: "faculty_expense_tracker"
});

db.connect((err) => {
  if (err) {
    console.log("MySQL Connection Error:", err);
  } else {
    console.log("MySQL Connected ✔");
  }
});

export default db;
