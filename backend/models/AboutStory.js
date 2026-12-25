
const mongoose = require("mongoose");

const aboutStorySchema = new mongoose.Schema(
    {
        subtitle: {
            type: String,
            default: "OUR JOURNEY"
        },
        heading: {
            type: String,
            default: "Fashion with a Purpose"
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

module.exports = mongoose.model("AboutStory", aboutStorySchema);
