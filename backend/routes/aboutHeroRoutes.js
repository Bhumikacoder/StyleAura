
const express = require("express");
const router = express.Router();

const {
    getHero,
    updateHero
} = require("../controllers/aboutHeroController");

router.get("/", getHero);
router.put("/", updateHero);

module.exports = router;
