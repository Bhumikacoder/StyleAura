
import React, { useEffect, useState } from "react";

function AboutOverview({ about, onSaveAbout }) {
    const [heading, setHeading] = useState("");
    const [description, setDescription] = useState("");
    const [buttonText, setButtonText] = useState("");
    const [buttonLink, setButtonLink] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (about) {
            setHeading(about.heading || "");
            setDescription(about.description || "");
            setButtonText(about.buttonText || "");
            setButtonLink(about.buttonLink || "");
        }
    }, [about]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        await onSaveAbout({
            heading,
            description,
            buttonText,
            buttonLink
        });

        setSaving(false);
    };

    return (
        <div className="about-overview">
            <div className="about-page-heading">
                <p>STYLEAURA ADMIN PANEL</p>
                <h3>About Management</h3>
                <span>Manage your website about section content.</span>
            </div>

            <div className="about-settings-card">
                <div className="about-card-heading">
                    <h5>About Section Details</h5>
                    <p>Update your brand introduction and button details.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="about-form-group">
                        <label>Heading</label>
                        <input
                            type="text"
                            value={heading}
                            onChange={e => setHeading(e.target.value)}
                            required
                        />
                    </div>

                    <div className="about-form-group">
                        <label>Description</label>
                        <textarea
                            rows="4"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="about-form-group">
                        <label>Button Text</label>
                        <input
                            type="text"
                            value={buttonText}
                            onChange={e => setButtonText(e.target.value)}
                            required
                        />
                    </div>

                    <div className="about-form-group">
                        <label>Button Link</label>
                        <input
                            type="text"
                            value={buttonLink}
                            onChange={e => setButtonLink(e.target.value)}
                            required
                        />
                    </div>

                    <div className="about-save-area">
                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AboutOverview;
