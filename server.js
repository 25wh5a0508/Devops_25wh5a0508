const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "eventdb508"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    console.log(err);
    return;
  }
  console.log("MySQL Connected");
});

app.post("/register", (req, res) => {
  const {
    full_name,
    email_id,
    phone_num,
    gender,
    dob,
    college_name,
    branch,
    event_name,
    address,
    city
  } = req.body;

  const sql = `
    INSERT INTO users
    (full_name, email_id, phone_num, gender, dob, college_name, branch, event_name, address, city)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      full_name,
      email_id,
      phone_num,
      gender,
      dob,
      college_name,
      branch,
      event_name,
      address,
      city
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Registration Failed" });
      }

      res.status(200).json({ message: "Registration Successful" });
    }
  );
});

app.listen(3000, () => {
  console.log("Server Running at Port 3000");
});
