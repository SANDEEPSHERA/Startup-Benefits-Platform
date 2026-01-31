const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Deal = require("./src/models/Deal");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const deals = [
  {
    title: "AWS Credits",
    description: "Get up to $5,000 in AWS credits for 2 years to scale your infrastructure.",
    partner: "Amazon Web Services",
    locked: true,
    category: "Cloud",
    eligibility: "Early-stage startups with less than $1M in funding.",
  },
  {
    title: "Google Cloud",
    description: "Start with $2,000 in Google Cloud credits and access to technical support.",
    partner: "Google",
    locked: true,
    category: "Cloud",
    eligibility: "New startups who haven't received previous credits.",
  },
  {
    title: "Stripe Credits",
    description: "Free payment processing for your first $20,000 in sales.",
    partner: "Stripe",
    locked: false,
    category: "Payments",
    eligibility: "All startups registered on the platform.",
  },
  {
    title: "Notion for Startups",
    description: "Get 6 months of Notion Plus for free, including unlimited AI.",
    partner: "Notion",
    locked: false,
    category: "Productivity",
    eligibility: "Startups with fewer than 50 employees.",
  },
  {
    title: "HubSpot for Startups",
    description: "90% off HubSpot for your first year.",
    partner: "HubSpot",
    locked: true,
    category: "Marketing",
    eligibility: "Venture-backed startups.",
  },
  {
    title: "Intercom",
    description: "95% off Intercom for early-stage startups.",
    partner: "Intercom",
    locked: false,
    category: "Marketing",
    eligibility: "Startups with <$1M funding and <5 employees.",
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");
    
    await Deal.deleteMany({});
    await Deal.insertMany(deals);
    
    console.log("Database seeded successfully 🌱");
    process.exit();
  } catch (error) {
    console.error("Seeding failed ❌", error);
    process.exit(1);
  }
};

seedDB();
