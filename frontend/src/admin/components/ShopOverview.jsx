
import React, { useEffect, useState } from "react";

const ShopOverview = () => {
    const [shop, setShop] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchShop = async () => {
            try {
                const response = await fetch("https://styleaura-backend-flqa.onrender.com/api/shop");
                const data = await response.json();
                if (response.ok) setShop(data.shop);
            } catch (error) {
                console.log("Shop Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchShop();
    }, []);

    const updateMain = (field, value) => {
        setShop(prev => ({ ...prev, [field]: value }));
    };

    const updateSection = (section, field, value) => {
        setShop(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const { _id, __v, createdAt, updatedAt, ...shopData } = shop;

            const response = await fetch("https://styleaura-backend-flqa.onrender.com/api/shop", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(shopData)
            });

            const data = await response.json();

            if (response.ok) {
                setShop(data.shop);
                alert("Shop Settings Updated Successfully!");
            } else {
                alert(data.message || "Unable to update shop settings.");
            }
        } catch (error) {
            console.log("Update Shop Error:", error);
            alert("Something went wrong!");
        } finally {
            setSaving(false);
        }
    };

    const sections = [
        { key: "newArrivals", title: "New Arrivals" },
        { key: "ethnicCollection", title: "Ethnic Collection" },
        { key: "everydayStyles", title: "Everyday Styles" }
    ];

    if (loading) return <p>Loading Shop Settings...</p>;
    if (!shop) return <p>Unable to load Shop Settings.</p>;

    return (
        <div className="shop-overview pt-0">

            <div className="shop-page-heading">
                <p>STYLEAURA ADMIN PANEL</p>
                <h3>Shop Page Management</h3>
                <span>Manage your shop page content and collections.</span>
            </div>

            <div className="shop-settings-card">
                <div className="shop-card-heading">
                    <h5>Main Shop Section</h5>
                    <p>Manage the main heading displayed on your shop page.</p>
                </div>

                <div className="shop-form-group">
                    <label>Shop Title</label>
                    <input
                        type="text"
                        value={shop.mainTitle || ""}
                        onChange={e => updateMain("mainTitle", e.target.value)}
                    />
                </div>

                <div className="shop-form-group">
                    <label>Shop Description</label>
                    <textarea
                        rows="3"
                        value={shop.mainDescription || ""}
                        onChange={e => updateMain("mainDescription", e.target.value)}
                    />
                </div>
            </div>

            {sections.map(section => (
                <div className="shop-settings-card" key={section.key}>
                    <div className="shop-card-heading">
                        <h5>{section.title}</h5>
                        <p>Manage the title, description and banner for this collection.</p>
                    </div>

                    <div className="shop-form-group">
                        <label>Section Title</label>
                        <input
                            type="text"
                            value={shop[section.key]?.title || ""}
                            onChange={e =>
                                updateSection(section.key, "title", e.target.value)
                            }
                        />
                    </div>

                    <div className="shop-form-group">
                        <label>Description</label>
                        <textarea
                            rows="3"
                            value={shop[section.key]?.description || ""}
                            onChange={e =>
                                updateSection(section.key, "description", e.target.value)
                            }
                        />
                    </div>

                    <div className="shop-form-group">
                        <label>Banner Image URL</label>
                        <input
                            type="text"
                            placeholder="Paste image URL"
                            value={shop[section.key]?.bannerImage || ""}
                            onChange={e =>
                                updateSection(section.key, "bannerImage", e.target.value)
                            }
                        />
                    </div>

                    {shop[section.key]?.bannerImage && (
                        <div className="shop-banner-preview">
                            <img
                                src={shop[section.key].bannerImage}
                                alt={section.title}
                            />
                        </div>
                    )}
                </div>
            ))}

            <div className="shop-save-area">
                <button onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </div>
    );
};

export default ShopOverview;
