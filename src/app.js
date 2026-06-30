const express = require("express");
const cors = require("cors");
const app = express();

const authRoute = require("./routes/auth.route");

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

module.exports = app;
