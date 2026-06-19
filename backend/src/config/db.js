const mysql = require("mysql2");

const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "YG10abcde",
  database: "store_rating_db"
});

module.exports = connection.promise();