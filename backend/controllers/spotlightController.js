
const Spotlight = require("../models/Spotlight");

const defaultItems = [
  {
    date: "OCTOBER 12, 2026",
    title: "StyleAura brings timeless fashion into everyday life..."
  },
  {
    date: "SEPTEMBER 21, 2026",
    title: "Discover the latest trends and redefine your style..."
  },
  {
    date: "AUGUST 08, 2026",
    title: "A fresh take on fashion, made for every moment..."
  },
  {
    date: "JULY 15, 2026",
    title: "Where elegance meets effortless everyday dressing..."
  }
];

const getSpotlight = async (req, res) => {
  try {
    let spotlight = await Spotlight.findOne();

    if (!spotlight) {
      spotlight = await Spotlight.create({
        newsItems: defaultItems
      });
    }

    res.json({ success: true, spotlight });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateSpotlight = async (req, res) => {
  try {
    const spotlight = await Spotlight.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Spotlight Updated Successfully!",
      spotlight
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSpotlight, updateSpotlight };
