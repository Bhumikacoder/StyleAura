
const mongoose = require("mongoose");

const footerSchema = new mongoose.Schema({
  tagline: { type: String, default: "Style that feels like you." },
  country: { type: String, default: "India" },

  exploreLinks: [{
    title: String,
    url: String
  }],

  informationLinks: [{
    title: String,
    url: String
  }],

  address: {
    name: { type: String, default: "StyleAura" },
    city: { type: String, default: "Faridabad" },
    state: { type: String, default: "Haryana" },
    country: { type: String, default: "India" }
  },

  email: { type: String, default: "hello@styleaura.com" },
  phone: { type: String, default: "+91 73038 91564" },
  copyright: { type: String, default: "© StyleAura 2026. All Rights Reserved." },

  socialLinks: {
    instagram: { type: String, default: "https://www.instagram.com/" },
    pinterest: { type: String, default: "https://www.pinterest.com/" },
    facebook: { type: String, default: "https://www.facebook.com/" },
    youtube: { type: String, default: "https://www.youtube.com/" }
  }
});

module.exports = mongoose.model("Footer", footerSchema);
