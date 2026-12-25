
const express = require("express");
const router = express.Router();

const {
    getStory,
    updateStory
} = require("../controllers/aboutStoryController");

router.get("/", getStory);
router.put("/", updateStory);

module.exports = router;
