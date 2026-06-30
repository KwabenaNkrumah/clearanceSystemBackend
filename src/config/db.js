const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  port: +process.env.DB_PORT,
});

(async function () {
  try {
    const results = await pool.query("SELECT NOW()");
    console.log("Database connected");
    console.log("Server Time: ", results.rows[0]);
  } catch (err) {
    console.log("Databse Connection Failed");
    console.log(err.message);
  }
})();

module.exports = pool;
