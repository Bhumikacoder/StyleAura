
const AboutHero = require("../models/AboutHero");

const getHero = async (req, res) => {
    try {
        let hero = await AboutHero.findOne();

        if (!hero) {
            hero = await AboutHero.create({});
        }

        res.status(200).json({ success: true, hero });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateHero = async (req, res) => {
    try {
        const { subtitle, heading, description, image } = req.body;

        const hero = await AboutHero.findOneAndUpdate(
            {},
            { subtitle, heading, description, image },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "About Hero Updated Successfully!",
            hero
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getHero, updateHero };
