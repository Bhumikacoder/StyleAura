const mongoose = require("mongoose");

const instagramSchema = new mongoose.Schema({
  images: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model("Instagram", instagramSchema);