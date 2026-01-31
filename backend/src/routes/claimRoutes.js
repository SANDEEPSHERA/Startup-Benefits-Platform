const express = require("express");
const router = express.Router();

const {
  claimDeal,
  getMyClaims,
} = require("../controllers/claimController");

const { protect } = require("../middleware/authMiddleware");

// Claim a deal (protected)
router.post("/:id", protect, claimDeal);

// Get logged in user's claims (protected)
router.get("/my", protect, getMyClaims);

module.exports = router;
