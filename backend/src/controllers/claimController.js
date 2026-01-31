const Claim = require("../models/Claim");
const Deal = require("../models/Deal");

exports.claimDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    // If deal is locked and user not verified
    if (deal.locked && !req.user.verified) {
      return res
        .status(403)
        .json({ message: "Verification required to claim this deal" });
    }

    const claim = await Claim.create({
      user: req.user._id,
      deal: deal._id,
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id }).populate("deal");
    res.json(claims);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
