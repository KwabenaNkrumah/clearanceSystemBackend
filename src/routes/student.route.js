const express = require("express");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const { getProfile } = require("../controllers/student.controller");

const router = express.Router();

router.get("/profile", authenticate, authorize("Student"), getProfile);

module.exports = router;
