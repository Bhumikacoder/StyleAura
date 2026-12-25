
import React, { useEffect, useState } from "react";

function AboutHeroOverview({ hero, onSaveHero }) {
    const [subtitle, setSubtitle] = useState("");
    const [heading, setHeading] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (hero) {
            setSubtitle(hero.subtitle || "");
            setHeading(hero.heading || "");
            setDescription(hero.description || "");
            setImage(hero.image || "");
        }
    }, [hero]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        await onSaveHero({ subtitle, heading, description, image });

        setSaving(false);
    };

    return (
        <div className="about-overview">
            <div className="about-settings-card">
                <div className="about-card-heading">
                    <h5>About Hero Section</h5>
                    <p>Manage your About page hero content and image.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="about-form-group">
                        <label>Subtitle</label>
                        <input value={subtitle} onChange={e => setSubtitle(e.target.value)} required />
                    </div>

                    <div className="about-form-group">
                        <label>Heading</label>
                        <input value={heading} onChange={e => setHeading(e.target.value)} required />
                    </div>

                    <div className="about-form-group">
                        <label>Description</label>
                        <textarea rows="4" value={description} onChange={e => setDescription(e.target.value)} />
                    </div>

                    <div className="about-form-group">
                        <label>Image URL</label>
                        <input value={image} onChange={e => setImage(e.target.value)} placeholder="Enter image URL" />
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

export default AboutHeroOverview;
