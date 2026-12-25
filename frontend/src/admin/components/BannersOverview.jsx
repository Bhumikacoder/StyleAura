
import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

const BannersOverview = ({
    banners = [],
    loading = false,
    onSaveBanner,
    onDeleteBanner
}) => {
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);

    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [label, setLabel] = useState("");
    const [button, setButton] = useState("");
    const [image, setImage] = useState("");

    const [editingBannerId, setEditingBannerId] = useState(null);

    // Reset Form
    const resetForm = () => {
        setTitle("");
        setSubtitle("");
        setLabel("");
        setButton("");
        setImage("");
        setEditingBannerId(null);
    };

    // Add Banner
    const handleAddBanner = () => {
        resetForm();
        setShowModal(true);
    };

    // Edit Banner
    
const handleEdit = (banner) => {
    setEditingBannerId(banner._id);
    setTitle(banner.title);
    setSubtitle(banner.subtitle);
    setLabel(banner.label);
    setButton(banner.button);
    setImage(banner.image);
    setShowModal(true);
};


    // Save Banner
    const handleSubmit = async (e) => {
        e.preventDefault();

        const bannerData = {
            title,
            subtitle,
            label,
            button,
            image
        };

        try {
            setSaving(true);

            await onSaveBanner(bannerData, editingBannerId);

            resetForm();
            setShowModal(false);

        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    };

    // Delete Banner
    const handleDeleteBanner = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this banner?"
        );

        if (confirmDelete) {
            onDeleteBanner(id);
        }
    };

    // Close Modal
    const handleCloseModal = () => {
        setShowModal(false);
        resetForm();
    };

    return (
        <>
            <section className="admin-products-section">

                <div className="admin-products-header">
                    <div className="navbar-page-heading pb-0">
                        <p>STYLEAURA ADMIN PANEL</p>
                        <h3>Banner Management</h3>
                        <span>Manage your website Banners</span>
                    </div>

                    <button
                        className="admin-add-button"
                        onClick={handleAddBanner}
                    >
                        <FaPlus /> Add Banner
                    </button>
                </div>

                <div className="admin-table-wrapper">
                    <table className="admin-products-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Banner</th>
                                <th>Title</th>
                                <th>Label</th>
                                <th>Button</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6">Loading banners...</td>
                                </tr>
                            ) : banners.length === 0 ? (
                                <tr>
                                    <td colSpan="6">No banners found</td>
                                </tr>
                            ) : (
                                banners.map((banner, index) => (
                                    <tr key={banner._id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <img
                                                src={banner.image}
                                                alt={banner.title}
                                                className="admin-product-image"
                                            />
                                        </td>

                                        <td>{banner.title}</td>
                                        <td>{banner.label}</td>
                                        <td>{banner.button}</td>

                                        <td>
                                            <div className="admin-table-actions">

                                                <button
                                                    className="admin-action-button"
                                                    onClick={() => handleEdit(banner)}
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    className="admin-action-button delete"
                                                    onClick={() => handleDeleteBanner(banner._id)}
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>

            </section>

            {/* Add / Edit Modal */}

            {showModal && (
                <div className="admin-modal-backdrop">

                    <div className="admin-product-modal">

                        <div className="admin-modal-header">
                            <h2>
                                {editingBannerId ? "Edit Banner" : "Add New Banner"}
                            </h2>

                            <button
                                type="button"
                                className="admin-modal-close"
                                onClick={handleCloseModal}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Banner Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter banner title"
                                required
                            />

                            <label>Subtitle</label>
                            <input
                                type="text"
                                value={subtitle}
                                onChange={(e) => setSubtitle(e.target.value)}
                                placeholder="Enter subtitle"
                                required
                            />

                            <label>Banner Label</label>
                            <input
                                type="text"
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                placeholder="NEW SEASON · 2026"
                                required
                            />

                            <label>Button Text</label>
                            <input
                                type="text"
                                value={button}
                                onChange={(e) => setButton(e.target.value)}
                                placeholder="Explore Collection"
                                required
                            />

                            <label>Banner Image URL</label>
                            <input
                                type="url"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="Enter image URL"
                                required
                            />

                            {image && (
                                <img
                                    src={image}
                                    alt="Banner Preview"
                                    style={{
                                        width: "100%",
                                        height: "150px",
                                        objectFit: "cover",
                                        marginTop: "12px",
                                        borderRadius: "8px"
                                    }}
                                />
                            )}

                            <button
                                type="submit"
                                className="admin-add-button w-100 mt-4"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingBannerId
                                        ? "Save Changes"
                                        : "Add Banner"}
                            </button>

                        </form>

                    </div>

                </div>
            )}

        </>
    );
};

export default BannersOverview;
