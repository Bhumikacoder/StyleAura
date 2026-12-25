
import React, { useEffect, useState } from "react";

const NavbarOverview = () => {
  const [navbar, setNavbar] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/navbar")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setNavbar(data.navbar);
        }
      })
      .catch(console.log);
  }, []);

  if (!navbar) {
    return <p className="p-4">Loading Navbar...</p>;
  }

  const updateField = (field, value) => {
    setNavbar((prev) => ({ ...prev, [field]: value }));
  };

  const updateMenu = (index, field, value) => {
    const items = [...navbar.menuItems];
    items[index] = { ...items[index], [field]: value };
    updateField("menuItems", items);
  };

  const updateSubmenu = (index, field, value) => {
    const items = [...navbar.submenuItems];
    items[index] = { ...items[index], [field]: value };
    updateField("submenuItems", items);
  };

  const addMenu = () => {
    updateField("menuItems", [
      ...navbar.menuItems,
      { title: "", url: "", hasSubmenu: false }
    ]);
  };

  const deleteMenu = (index) => {
    updateField(
      "menuItems",
      navbar.menuItems.filter((_, i) => i !== index)
    );
  };

  const addSubmenu = () => {
    updateField("submenuItems", [
      ...navbar.submenuItems,
      { title: "", image: "", link: "" }
    ]);
  };

  const deleteSubmenu = (index) => {
    updateField(
      "submenuItems",
      navbar.submenuItems.filter((_, i) => i !== index)
    );
  };

  const saveNavbar = async () => {
    try {
      setSaving(true);

      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/navbar", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(navbar)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setNavbar(data.navbar);
        alert("Navbar Updated Successfully!");
      } else {
        alert(data.message || "Navbar update failed!");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  const input = (label, value, onChange, placeholder = "") => (
    <div className="mb-3">
      <label className="form-label navbar-label">{label}</label>
      <input
        type="text"
        className="form-control navbar-input"
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );

  return (
    <div className="navbar-management">

      {/* Page Heading */}
      <div className="navbar-page-heading">
        <p>STYLEAURA ADMIN PANEL</p>
        <h3>Navbar Management</h3>
        <span>
          Manage your website logo, navigation and dropdown menu.
        </span>
      </div>

      <div className="row g-4">

        {/* Logo Settings */}
        <div className="col-12 col-lg-6">
          <div className="navbar-card">
            <h5>Logo Settings</h5>
            <p className="navbar-card-desc">
              Customize your brand identity.
            </p>

            <select
              className="form-select navbar-input mb-3"
              value={navbar.logoType || "text"}
              onChange={(e) =>
                updateField("logoType", e.target.value)
              }
            >
              <option value="text">Text Logo</option>
              <option value="image">Image Logo</option>
            </select>

            {navbar.logoType === "text" ? (
              input(
                "Logo Text",
                navbar.logoText,
                (value) => updateField("logoText", value)
              )
            ) : (
              input(
                "Logo Image URL",
                navbar.logoImage,
                (value) => updateField("logoImage", value),
                "Enter logo image URL"
              )
            )}

            {navbar.logoType === "image" && navbar.logoImage && (
              <img
                src={navbar.logoImage}
                alt="Logo Preview"
                className="navbar-preview"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            )}
          </div>
        </div>

        {/* Explore Button */}
        <div className="col-12 col-lg-6">
          <div className="navbar-card">
            <h5>Explore Button</h5>
            <p className="navbar-card-desc">
              Customize your navigation button.
            </p>

            {input(
              "Button Text",
              navbar.exploreButtonText,
              (value) => updateField("exploreButtonText", value)
            )}

            {input(
              "Button Link",
              navbar.exploreButtonLink,
              (value) => updateField("exploreButtonLink", value),
              "/shop"
            )}
          </div>
        </div>

        {/* Menu Items */}
        <div className="col-12 col-lg-6">
          <div className="navbar-card">
            <h5>Menu Items</h5>
            <p className="navbar-card-desc">
              Manage your main navigation links.
            </p>

            {navbar.menuItems.map((item, index) => (
              <div className="navbar-item-box" key={item._id || index}>

                <div className="navbar-item-heading">
                  <span>MENU ITEM {index + 1}</span>

                  <button
                    type="button"
                    className="navbar-delete"
                    onClick={() => deleteMenu(index)}
                  >
                    Delete
                  </button>
                </div>

                {input(
                  "Menu Title",
                  item.title,
                  (value) => updateMenu(index, "title", value),
                  "Enter menu title"
                )}

                {input(
                  "Menu URL",
                  item.url,
                  (value) => updateMenu(index, "url", value),
                  "/shop"
                )}

                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={Boolean(item.hasSubmenu)}
                    onChange={(e) =>
                      updateMenu(index, "hasSubmenu", e.target.checked)
                    }
                  />

                  <label className="form-check-label">
                    Show Dropdown
                  </label>
                </div>

              </div>
            ))}

            <button
              type="button"
              className="navbar-add-btn"
              onClick={addMenu}
            >
              + Add Menu
            </button>
          </div>
        </div>

        {/* Dropdown Settings */}
        <div className="col-12 col-lg-6">
          <div className="navbar-card">
            <h5>Dropdown Settings</h5>
            <p className="navbar-card-desc">
              Manage dropdown heading and links.
            </p>

            {input(
              "Dropdown Heading",
              navbar.dropdownHeading,
              (value) => updateField("dropdownHeading", value)
            )}

            {input(
              "Dropdown Subtitle",
              navbar.dropdownSubtitle,
              (value) => updateField("dropdownSubtitle", value)
            )}

            <div className="navbar-divider"></div>

            <h6 className="navbar-subheading">Submenu Items</h6>

            {navbar.submenuItems.map((item, index) => (
              <div className="navbar-item-box" key={item._id || index}>

                <div className="navbar-item-heading">
                  <span>SUBMENU ITEM {index + 1}</span>

                  <button
                    type="button"
                    className="navbar-delete"
                    onClick={() => deleteSubmenu(index)}
                  >
                    Delete
                  </button>
                </div>

                {input(
                  "Submenu Title",
                  item.title,
                  (value) => updateSubmenu(index, "title", value),
                  "Enter submenu title"
                )}

                {input(
                  "Image URL",
                  item.image,
                  (value) => updateSubmenu(index, "image", value),
                  "Enter image URL"
                )}

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="navbar-preview"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}

                {input(
                  "Submenu Link",
                  item.link,
                  (value) => updateSubmenu(index, "link", value),
                  "/shop"
                )}

              </div>
            ))}

            <button
              type="button"
              className="navbar-add-btn mb-3"
              onClick={addSubmenu}
            >
              + Add Submenu
            </button>

            {input(
              "Dropdown Footer Text",
              navbar.dropdownFooter,
              (value) => updateField("dropdownFooter", value)
            )}

          </div>
        </div>

      </div>

      {/* Save Button */}
      <div className="navbar-save-area">
        <button
          type="button"
          className="navbar-save-btn"
          onClick={saveNavbar}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Navbar"}
        </button>
      </div>

    </div>
  );
};

export default NavbarOverview;
