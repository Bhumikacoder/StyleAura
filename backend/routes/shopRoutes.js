
const express = require("express");
const router = express.Router();

const {
    getShopSettings,
    updateShopSettings
} = require("../controllers/shopController");

const adminAuth = require("../middleware/adminAuth");

// Public Route
router.get("/", getShopSettings);

// Admin Route
router.put("/", adminAuth, updateShopSettings);

module.exports = router;
