
const Shop = require("../models/Shop");

// Get Shop Settings
const getShopSettings = async (req, res) => {
    try {
        let shop = await Shop.findOne();

        if (!shop) {
            shop = await Shop.create({});
        }

        res.status(200).json({
            success: true,
            shop
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Shop Settings
const updateShopSettings = async (req, res) => {
    try {
        const shop = await Shop.findOneAndUpdate(
            {},
            { $set: req.body },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Shop Settings Updated Successfully",
            shop
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getShopSettings,
    updateShopSettings
};
