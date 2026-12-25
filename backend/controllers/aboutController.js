
const About = require("../models/About");

// Get About Section
const getAbout = async (req, res) => {
    try {
        let about = await About.findOne();

        if (!about) {
            about = await About.create({});
        }

        res.status(200).json({
            success: true,
            about
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update About Section
const updateAbout = async (req, res) => {
    try {
        const { heading, description, buttonText, buttonLink } = req.body;

        const about = await About.findOneAndUpdate(
            {},
            { heading, description, buttonText, buttonLink },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "About Section Updated Successfully!",
            about
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getAbout, updateAbout };
