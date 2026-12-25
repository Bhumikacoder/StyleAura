
const AboutStory = require("../models/AboutStory");

const getStory = async (req, res) => {
    try {
        let story = await AboutStory.findOne();

        if (!story) {
            story = await AboutStory.create({});
        }

        res.status(200).json({ success: true, story });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateStory = async (req, res) => {
    try {
        const { subtitle, heading, description, image } = req.body;

        const story = await AboutStory.findOneAndUpdate(
            {},
            { subtitle, heading, description, image },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "About Story Updated Successfully!",
            story
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getStory, updateStory };
