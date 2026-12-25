
const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: "Fashion that feels like you."
    },
    description: {
      type: String,
      default: "We believe great style is more than what you wear. It's about feeling confident, comfortable and beautifully yourself."
    },
    buttonText: {
      type: String,
      default: "Discover our story"
    },
    buttonLink: {
      type: String,
      default: "/about"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("About", aboutSchema);
