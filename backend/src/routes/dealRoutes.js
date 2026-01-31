const express = require("express");
const router = express.Router();

const {
  createDeal,
  getAllDeals,
  getSingleDeal,
} = require("../controllers/dealController");

router.post("/", createDeal);       // Add new deal
router.get("/", getAllDeals);       // Get all deals
router.get("/:id", getSingleDeal);  // Get one deal

module.exports = router;
