import React from "react";
import { FaHome,
    FaBox,
    FaThLarge,
    FaImage,
    FaInfoCircle,
    FaVideo,
    FaStar,
    FaComments,
    FaShareAlt,
    FaLayerGroup,
    FaBars,
    FaSignOutAlt,
    FaShoppingBag } from "react-icons/fa";

const AdminSidebar = () => {

  const handleLogout = async () => {
    await fetch("https://styleaura-backend-flqa.onrender.com/api/admin/logout", {
        method: "POST",
        credentials: "include"
    });

    window.location.href = "/admin/login";
};

  return (
    <aside className="admin-sidebar">
      <h2 className="admin-logo">
        StyleAura<span>.</span>
      </h2>

      <nav className="admin-nav">
        <a href="/admin" className="admin-nav-link">
          <FaHome />
          <span>Dashboard</span>
        </a>

        <a href="/admin/navbar" className="admin-nav-link">
          <FaBars />
          <span>Navbar</span>
        </a>

        <a href="/admin/products" className="admin-nav-link">
          <FaBox />
          <span>Products</span>
        </a>

        <a href="/admin/shop" className="admin-nav-link">
          <FaShoppingBag />
          <span>Shop Management</span>
        </a>

        <a href="/admin/categories" className="admin-nav-link">
          <FaThLarge />
          <span>Categories</span>
        </a>

        <a href="/admin/banners" className="admin-nav-link">
            <FaImage />
            <span>Banners</span>
        </a>

        <a href="/admin/about" className="admin-nav-link">
          <FaInfoCircle  />
          <span>About</span>
        </a>

        <a href="/admin/video" className="admin-nav-link">
          <FaVideo  />
          <span>Video</span>
        </a>

        <a href="/admin/spotlight" className="admin-nav-link">
          <FaStar  />
          <span>Spotlight</span>
        </a>

        <a href="/admin/testimonial" className="admin-nav-link">
          <FaComments />
          <span>Testimonial</span>
        </a>

        <a href="/admin/social" className="admin-nav-link">
          <FaShareAlt  />
          <span>Social Media</span>
        </a>

        <a href="/admin/footer" className="admin-nav-link">
          <FaLayerGroup  />
          <span>Footer</span>
        </a>

        <a href="/admin/settings" onClick={handleLogout} className="admin-nav-link">
          <FaSignOutAlt  />
          <span>LOG OUT</span>
        </a>

      </nav>

      <div className="admin-sidebar-bottom">
        <p>Style that feels like you.</p>

        <a href="/" className="admin-nav-link">
          <FaSignOutAlt />
          <span>Back to Website</span>
        </a>
      </div>
    </aside>
  );
};

export default AdminSidebar;