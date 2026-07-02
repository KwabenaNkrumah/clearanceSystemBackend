const express = require("express");
const cors = require("cors");
const app = express();

const authRoute = require("./routes/auth.route");
const testRoute = require("./routes/test.route");
const studentRoute = require("./routes/student.route");
const clearanceRoute = require("./routes/clearance.route");
const officerRoute = require("./routes/officer.route");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  console.log(process.env.PORT);
  res.status(200).json({
    success: true,
    message: "University Clearance API",
  });
});

app.use("/api/auth", authRoute);
app.use("/api/test", testRoute);
app.use("/api/students", studentRoute);
app.use("/api/clearance", clearanceRoute);
app.use("/api/officers", officerRoute);

module.exports = app;
