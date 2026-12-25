
const express = require("express");
const router = express.Router();

const { getNavbar, updateNavbar } = require("../controllers/navbarController");

router.get("/", getNavbar);

router.put("/", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please login first."
    });
  }
  next();
}, updateNavbar);

module.exports = router;
