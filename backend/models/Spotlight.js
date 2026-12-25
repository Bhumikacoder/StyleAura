
const mongoose = require("mongoose");

const spotlightSchema = new mongoose.Schema({
  heading: {
    type: String,
    default: "StyleAura in the spotlight."
  },
  newsItems: [
    {
      date: String,
      title: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Spotlight", spotlightSchema);
