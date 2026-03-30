const express = require("express");
const app = express();
const mySql = require("mysql2");

const connection = mySql.createConnection({
  host: "localhost",
  user: "root",
  password: "PRIyaNPRIya",
  database: "testDB",
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Connection has been created");

  const creationQuery = `create table Students(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(50)
    )`;

  connection.execute(creationQuery, (err) => {
    if (err) {
      console.log(err);
      connection.end;
      return;
    }
    console.log("Table is Created");
  });
});
app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(3000, (err) => {
  console.log("Server is running in 3000");
});
