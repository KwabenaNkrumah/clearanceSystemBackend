const express = require("express");

const auuthenicate = require("../middleware/auth.middleware");
const authenticate = require("../middleware/auth.middleware");
const router = express.Router();

router.get("/profile", authenticate, (req, res) => {
  console.log("Profile");
  res.status(200).json({
    success: true,
    message: "Access Granted",
    user: req.user,
  });
});

module.exports = router;
