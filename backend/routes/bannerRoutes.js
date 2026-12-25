
const express = require("express");
const router = express.Router();

const {
    getBanners,
    addBanner,
    updateBanner,
    deleteBanner
} = require("../controllers/bannerController");

// Public route
router.get("/", getBanners);

// Admin routes
router.post("/add", addBanner);
router.put("/:id", updateBanner);
router.delete("/:id", deleteBanner);

module.exports = router;
