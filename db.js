const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "react_auth",
    port: 3306,
});
db.connect(err => {
    if (err) throw err;
    console.log("MySQL connected (XAMPP)");
});

module.exports = db;