const express = require("express");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const { applyForClearance } = require("../controllers/clearance.controller");

const router = express.Router();

router.post("/apply", authenticate, authorize("Student"), applyForClearance);

module.exports = router;
