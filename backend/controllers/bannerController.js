
const Banner = require("../models/bannerModel");

// Get All Banners
const getBanners = async (req, res) => {
    try {
        const banners = await Banner.find().sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            banners
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add Banner
const addBanner = async (req, res) => {
    try {
        const { title, subtitle, label, button, image } = req.body;

        const banner = await Banner.create({
            title,
            subtitle,
            label,
            button,
            image
        });

        res.status(201).json({
            success: true,
            message: "Banner Added Successfully!",
            banner
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Banner
const updateBanner = async (req, res) => {
    try {
        const { title, subtitle, label, button, image } = req.body;

        const banner = await Banner.findByIdAndUpdate(
            req.params.id,
            {
                title,
                subtitle,
                label,
                button,
                image
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Banner Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Banner Updated Successfully!",
            banner
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Banner
const deleteBanner = async (req, res) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);

        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Banner Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Banner Deleted Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getBanners,
    addBanner,
    updateBanner,
    deleteBanner
};
