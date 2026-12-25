
const express = require("express");
const router = express.Router();

const { getInstagram, updateInstagram } = require("../controllers/instagramController");

router.get("/", getInstagram);

router.put("/", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
}, updateInstagram);

module.exports = router;
