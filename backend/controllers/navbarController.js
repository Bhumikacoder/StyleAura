
const Navbar = require("../models/Navbar");

const getNavbar = async (req, res) => {
  try {
    let navbar = await Navbar.findOne();

    if (!navbar) {
      navbar = await Navbar.create({
        menuItems: [
          { title: "Shop", url: "/shop", hasSubmenu: true },
          { title: "Collections", url: "/collections" },
          { title: "About", url: "/about" }
        ],
        submenuItems: [
          {
            title: "New Arrivals",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
            link: "/shop"
          },
          {
            title: "Ethnic Collection",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
            link: "/collections"
          },
          {
            title: "Everyday Styles",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
            link: "/shop"
          }
        ]
      });
    }

    res.json({ success: true, navbar });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateNavbar = async (req, res) => {
  try {
    const navbar = await Navbar.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ success: true, navbar });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getNavbar, updateNavbar };
