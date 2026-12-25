
const Instagram = require("../models/Instagram");

const getInstagram = async (req, res) => {
  try {
    let instagram = await Instagram.findOne();

    if (!instagram) {
      instagram = await Instagram.create({
        images: [
          "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85",
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85",
          "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85",
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85"
        ]
      });
    }

    res.json({ success: true, instagram });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const updateInstagram = async (req, res) => {
  try {
    if (!Array.isArray(req.body.images)) {
      return res.status(400).json({
        success: false,
        message: "Images must be an array."
      });
    }

    const instagram = await Instagram.findOneAndUpdate(
      {},
      { images: req.body.images },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ success: true, instagram });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = { getInstagram, updateInstagram };
