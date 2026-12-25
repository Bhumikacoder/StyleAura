
const express = require("express");
const router = express.Router();

const {
  addTestimonial,
  getTestimonials,
  getAllTestimonials,
  updateTestimonial,
  deleteTestimonial
} = require("../controllers/testimonialController");

router.post("/", addTestimonial);
router.get("/", getTestimonials);

// Admin Routes
router.get("/admin", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }
  next();
}, getAllTestimonials);

router.put("/:id", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }
  next();
}, updateTestimonial);

router.delete("/:id", (req, res, next) => {
  if (!req.session.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }
  next();
}, deleteTestimonial);

module.exports = router;
