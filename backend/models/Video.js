
const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      default: "THE STYLEAURA EDIT"
    },
    heading: {
      type: String,
      default: "Made to be remembered."
    },
    description: {
      type: String,
      default: "Discover the art of dressing beautifully. Thoughtful details. Timeless style."
    },
    videoUrl: {
      type: String,
      default: "/videos/fashion-video.mp4"
    },
    kicker: {
      type: String,
      default: "STYLE THAT FEELS LIKE YOU"
    },
    videoHeading: {
      type: String,
      default: "Your style. Your story."
    },
    buttonText: {
      type: String,
      default: "Explore the collection"
    },
    buttonLink: {
      type: String,
      default: "/collections"
    },
    stamp: {
      type: String,
      default: "SA"
    },
    bottomText: {
      type: String,
      default: "STYLEAURA · NEW SEASON"
    },
    slideNumber: {
      type: String,
      default: "01 / 03"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Video", videoSchema);
