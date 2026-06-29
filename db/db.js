const pg = require("pg");

const db = new pg.Client({
  host: "127.0.0.1",
  password: "",
  database: "ClearanceDB",
  user: "root",
  port: 5432,
});
