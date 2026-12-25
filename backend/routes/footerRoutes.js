
const express = require("express");
const router = express.Router();

const { getFooter, updateFooter } = require("../controllers/footerController");

router.get("/", getFooter);

router.put("/", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }
  next();
}, updateFooter);

module.exports = router;
