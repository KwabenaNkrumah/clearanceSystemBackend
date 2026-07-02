const express = require("express");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const {
  getDashboard,
  reviewClearance,
} = require("../controllers/officer.controller");

const router = express.Router();

router.get("/dashboard", authenticate, authorize("Officer"), getDashboard);
router.patch(
  "/reviews/:reviewId",
  authenticate,
  authorize("Officer"),
  reviewClearance,
);

module.exports = router;
