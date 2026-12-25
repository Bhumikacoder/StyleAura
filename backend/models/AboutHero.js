
const mongoose = require("mongoose");

const aboutHeroSchema = new mongoose.Schema(
    {
        subtitle: {
            type: String,
            default: "OUR STORY"
        },
        heading: {
            type: String,
            default: "The Story Behind StyleAura"
        },
        description: {
            type: String,
            default: ""
        },
        image: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("AboutHero", aboutHeroSchema);
