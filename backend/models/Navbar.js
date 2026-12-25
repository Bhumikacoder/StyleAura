
const mongoose = require("mongoose");

const navbarSchema = new mongoose.Schema({
  logoText: { type: String, default: "StyleAura" },
  logoImage: { type: String, default: "" },
  logoType: { type: String, default: "text" },

  menuItems: [{
    title: String,
    url: String,
    hasSubmenu: { type: Boolean, default: false }
  }],

  dropdownHeading: { type: String, default: "EXPLORE STYLEAURA" },
  dropdownSubtitle: { type: String, default: "Find your style." },

  submenuItems: [{
    title: String,
    image: String,
    link: String
  }],

  dropdownFooter: {
    type: String,
    default: "STYLEAURA · DRESS YOUR MOMENTS"
  },

  exploreButtonText: {
    type: String,
    default: "Explore Shop"
  },

  exploreButtonLink: {
    type: String,
    default: "/shop"
  }
});

module.exports = mongoose.model("Navbar", navbarSchema);
