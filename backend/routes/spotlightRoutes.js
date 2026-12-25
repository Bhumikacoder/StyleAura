
const express = require("express");
const router = express.Router();

const {
  getSpotlight,
  updateSpotlight
} = require("../controllers/spotlightController");

router.get("/", getSpotlight);
router.put("/", updateSpotlight);

module.exports = router;
