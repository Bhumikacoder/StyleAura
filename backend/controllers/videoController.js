
const Video = require("../models/Video");

// Get Video Section
const getVideo = async (req, res) => {
    try {
        let video = await Video.findOne();

        if (!video) {
            video = await Video.create({});
        }

        res.status(200).json({
            success: true,
            video
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Video Section
const updateVideo = async (req, res) => {
    try {
        const video = await Video.findOneAndUpdate(
            {},
            req.body,
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Video Section Updated Successfully!",
            video
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getVideo, updateVideo };
