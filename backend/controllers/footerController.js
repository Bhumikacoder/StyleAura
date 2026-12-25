
const Footer = require("../models/Footer");

const getFooter = async (req, res) => {
  try {
    let footer = await Footer.findOne();

    if (!footer) {
      footer = await Footer.create({
        exploreLinks: [
          { title: "Home", url: "/" },
          { title: "Shop", url: "/shop" },
          { title: "Collections", url: "/collections" },
          { title: "Our Story", url: "/about" }
        ],
        informationLinks: [
          { title: "Contact Us", url: "/contact" },
          { title: "FAQs", url: "/faq" },
          { title: "Privacy Policy", url: "/privacy" },
          { title: "Terms & Conditions", url: "/terms" }
        ]
      });
    }

    res.json({ success: true, footer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateFooter = async (req, res) => {
  try {
    const footer = await Footer.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ success: true, footer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getFooter, updateFooter };
