import React, { useEffect, useState } from "react";

const FooterOverview = () => {
  const [footer, setFooter] = useState(null);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/footer")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setFooter(data.footer);
      })
      .catch((error) => console.log(error));
  }, []);

  const updateField = (field, value) =>
    setFooter({ ...footer, [field]: value });

  const updateNested = (section, field, value) =>
    setFooter({
      ...footer,
      [section]: { ...footer[section], [field]: value }
    });

  const updateLink = (section, index, field, value) => {
    const updated = [...footer[section]];
    updated[index] = { ...updated[index], [field]: value };
    updateField(section, updated);
  };

  const addLink = (section) =>
    updateField(section, [...footer[section], { title: "", url: "" }]);

  const deleteLink = (section, index) =>
    updateField(
      section,
      footer[section].filter((_, i) => i !== index)
    );

  const saveFooter = async () => {
    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/footer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(footer)
      });

      const data = await res.json();

      if (data.success) {
        setFooter(data.footer);
        alert("Footer updated successfully!");
      } else alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  if (!footer) return <p>Loading Footer...</p>;

  const input = (label, value, onChange) => (
    <div className="footer-form-group">
      <label>{label}</label>
      <input
        className="form-control"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );

  const linkSection = (title, section) => (
    <div className="footer-settings-card">
      <h5 className="footer-card-heading">{title}</h5>

      {footer[section].map((link, index) => (
        <div className="footer-link-item" key={link._id || index}>
          <div className="footer-link-fields">
            <input
              className="form-control"
              placeholder="Link Title"
              value={link.title || ""}
              onChange={(e) =>
                updateLink(section, index, "title", e.target.value)
              }
            />

            <input
              className="form-control"
              placeholder="Link URL"
              value={link.url || ""}
              onChange={(e) =>
                updateLink(section, index, "url", e.target.value)
              }
            />

            <button
              type="button"
              className="footer-delete-btn"
              onClick={() => deleteLink(section, index)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="footer-add-btn"
        onClick={() => addLink(section)}
      >
        + Add Link
      </button>
    </div>
  );

  return (
    <div className="footer-overview">
      <div className="footer-page-heading">
        <p>WEBSITE CONTENT</p>
        <h3>Footer Management</h3>
        <span>Manage your website footer details and links.</span>
      </div>

      <div className="footer-settings-card">
        <h5 className="footer-card-heading">Footer Details</h5>
        {input("Tagline", footer.tagline, (v) => updateField("tagline", v))}
        {input("Country", footer.country, (v) => updateField("country", v))}
      </div>

      {linkSection("Explore Links", "exploreLinks")}
      {linkSection("Information Links", "informationLinks")}

      <div className="footer-settings-card">
        <h5 className="footer-card-heading">Address</h5>
        {Object.entries(footer.address || {}).map(([field, value]) =>
          input(field, value, (v) => updateNested("address", field, v))
        )}
      </div>

      <div className="footer-settings-card">
        <h5 className="footer-card-heading">Contact Details</h5>
        {input("Email", footer.email, (v) => updateField("email", v))}
        {input("Phone", footer.phone, (v) => updateField("phone", v))}
      </div>

      <div className="footer-settings-card">
        <h5 className="footer-card-heading">Social Media Links</h5>
        {Object.entries(footer.socialLinks || {}).map(([field, value]) =>
          input(field, value, (v) => updateNested("socialLinks", field, v))
        )}
      </div>

      <div className="footer-settings-card">
        <h5 className="footer-card-heading">Copyright</h5>
        {input("Copyright Text", footer.copyright, (v) =>
          updateField("copyright", v)
        )}
      </div>

      <div className="footer-save-area">
        <button className="footer-save-btn" onClick={saveFooter}>
          Save Footer
        </button>
      </div>
    </div>
  );
};

export default FooterOverview;
