
const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema({
    mainTitle: {
        type: String,
        default: "Shop All"
    },
    mainDescription: {
        type: String,
        default: "Discover styles that feel beautifully you."
    },
    newArrivals: {
        title: { type: String, default: "New Arrivals" },
        description: { type: String, default: "Discover the latest additions to your wardrobe." },
        bannerImage: { type: String, default: "" }
    },
    ethnicCollection: {
        title: { type: String, default: "Ethnic Collection" },
        description: { type: String, default: "Celebrate timeless elegance with our ethnic styles." },
        bannerImage: { type: String, default: "" }
    },
    everydayStyles: {
        title: { type: String, default: "Everyday Styles" },
        description: { type: String, default: "Effortless styles made for your everyday moments." },
        bannerImage: { type: String, default: "" }
    }
}, { timestamps: true });

module.exports = mongoose.model("Shop", shopSchema);
