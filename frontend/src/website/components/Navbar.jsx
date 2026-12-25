
import React, { useState, useEffect, useRef } from "react";
import {
  FaInstagram,
  FaPinterest,
  FaYoutube,
  FaChevronRight,
  FaBars,
  FaTimes
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);
  const [navbar, setNavbar] = useState(null);

  const lastScrollY = useRef(0);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/navbar")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setNavbar(data.navbar);
      })
      .catch(console.log);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current) {
        setHideNavbar(true);
      } else if (currentScrollY < lastScrollY.current) {
        setHideNavbar(false);
      }

      if (currentScrollY <= 10) setHideNavbar(false);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setActiveMenu("");

  const closeMobileMenu = () => {
    setMobileMenu(false);
    setActiveMenu("");
  };

  // Dynamic submenu link
  const getSubmenuLink = (item) => {
    return item.link || item.url || "/shop";
  };

  if (!navbar) return null;

  const shopMenu = navbar.menuItems?.find((item) => item.hasSubmenu);

  return (
    <header className={`floating-header ${hideNavbar ? "navbar-hidden" : ""}`}>
      <div className="floating-navbar">

        {/* Logo */}
        <Link to="/" className="floating-logo" onClick={closeMobileMenu}>
          {navbar.logoType === "image" && navbar.logoImage ? (
            <img src={navbar.logoImage} alt="StyleAura" />
          ) : (
            <>{navbar.logoText}<span>.</span></>
          )}
        </Link>

        {/* Desktop Navigation */}
        <div
          className="floating-nav-center"
          onMouseLeave={closeMenu}
        >
          <nav className="floating-nav-pill">
            {navbar.menuItems?.map((item, index) => (
              <Link
                key={item._id || index}
                to={item.url || "/"}
                className={`floating-nav-link ${
                  item.hasSubmenu && activeMenu === "shop" ? "selected" : ""
                }`}
                onMouseEnter={() =>
                  item.hasSubmenu ? setActiveMenu("shop") : closeMenu()
                }
                onClick={closeMenu}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Dropdown */}
          {shopMenu && (
            <div
              className={`floating-dropdown ${
                activeMenu === "shop" ? "dropdown-open" : ""
              }`}
            >
              <div className="dropdown-heading">
                <div>
                  <p>{navbar.dropdownHeading}</p>
                  <h3>{navbar.dropdownSubtitle}</h3>
                </div>

                <Link
                  to={shopMenu.url || "/shop"}
                  className="dropdown-view-all"
                  onClick={closeMenu}
                >
                  View all <FaChevronRight />
                </Link>
              </div>

              <div className="dropdown-cards">
                {navbar.submenuItems?.map((item, index) => (
                  <Link
                    to={getSubmenuLink(item)}
                    className="dropdown-card"
                    key={item._id || index}
                    onClick={closeMenu}
                  >
                    <img src={item.image} alt={item.title} />
                    <div className="dropdown-card-content">
                      <span>{item.title}</span>
                      <FaChevronRight />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="dropdown-footer">
                <span>{navbar.dropdownFooter}</span>
                <div className="dropdown-socials">
                  <FaInstagram />
                  <FaPinterest />
                  <FaYoutube />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="floating-nav-actions">
          <Link
            to={navbar.exploreButtonLink || "/shop"}
            className="floating-shop-button"
          >
            {navbar.exploreButtonText}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="floating-mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`floating-mobile-menu ${
          mobileMenu ? "mobile-menu-open" : ""
        }`}
      >
        <Link to="/" onClick={closeMobileMenu}>Home</Link>

        {navbar.menuItems?.map((item, index) => (
          <div key={item._id || index}>
            <Link to={item.url || "/"} onClick={closeMobileMenu}>
              {item.title}
            </Link>

            {item.hasSubmenu && navbar.submenuItems?.map((subItem, subIndex) => (
              <Link
                to={getSubmenuLink(subItem)}
                className="mobile-submenu-link"
                key={subItem._id || subIndex}
                onClick={closeMobileMenu}
              >
                {subItem.title}
              </Link>
            ))}
          </div>
        ))}

        <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>

        <Link
          to={navbar.exploreButtonLink || "/shop"}
          onClick={closeMobileMenu}
        >
          {navbar.exploreButtonText}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
