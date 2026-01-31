const mongoose = require("mongoose");

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    partner: {
      type: String,
    },

    locked: {
      type: Boolean,
      default: false,
    },

    category: {
      type: String,
      default: "Other",
    },

    eligibility: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Deal", dealSchema);
