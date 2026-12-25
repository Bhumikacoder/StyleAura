

const Testimonial = require("../models/Testimonial");

// Add Experience
const addTestimonial = async (req, res) => {
  try {
    const { name, rating, experience } = req.body;

    if (!name || !rating || !experience) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields"
      });
    }

    const testimonial = await Testimonial.create({
      name,
      rating,
      experience
    });

    res.status(201).json({
      success: true,
      message: "Experience submitted successfully!",
      testimonial
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Approved Testimonials
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({
      status: "Approved"
    });

    res.json({ success: true, testimonials });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Testimonials for Admin
const getAllTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({
      createdAt: -1
    });

    res.json({ success: true, testimonials });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Status
const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found"
      });
    }

    res.json({ success: true, testimonial });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Testimonial
const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(
      req.params.id
    );

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found"
      });
    }

    res.json({
      success: true,
      message: "Testimonial Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  addTestimonial,
  getTestimonials,
  getAllTestimonials,
  updateTestimonial,
  deleteTestimonial
};
