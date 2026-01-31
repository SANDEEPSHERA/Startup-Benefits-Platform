const Deal = require("../models/Deal");

exports.createDeal = async (req, res) => {
  try {
    const deal = await Deal.create(req.body);
    res.status(201).json(deal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllDeals = async (req, res) => {
  try {
    const { category, access } = req.query;
    let query = {};

    if (category && category !== "All") {
      query.category = category;
    }

    if (access === "locked") {
      query.locked = true;
    } else if (access === "unlocked") {
      query.locked = false;
    }

    const deals = await Deal.find(query);
    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSingleDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    res.json(deal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
