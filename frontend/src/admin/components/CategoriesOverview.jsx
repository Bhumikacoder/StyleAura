
import React, { useState } from "react";

function CategoriesOverview({ categories, onSaveCategory, onDeleteCategory }) {
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const placeholder = "https://placehold.co/600x700/f8f3ed/49352d?text=StyleAura";

    const handleEdit = (category) => {
        setEditId(category._id);
        setName(category.name);
        setDescription(category.description || "");
        setImage(category.image || "");
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const saved = await onSaveCategory({ name, description, image }, editId);

        if (saved) {
            handleCancel();
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditId(null);
        setName("");
        setDescription("");
        setImage("");
    };

    return (
        <div className="categories-overview">

            <div className="categories-page-heading">
                <div>
                    <p>STYLEAURA ADMIN PANEL</p>
                    <h3>Categories Management</h3>
                    <span>Manage your store categories and collections.</span>
                </div>

                <button
                    className="categories-add-btn"
                    onClick={() => setShowForm(true)}
                >
                    + Add Category
                </button>
            </div>

            {showForm && (
                <div className="category-form-card">
                    <div className="category-form-heading">
                        <h5>{editId ? "Edit Category" : "Add New Category"}</h5>
                        <button type="button" onClick={handleCancel}>✕</button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="category-form-group">
                            <label>Category Name</label>
                            <input
                                type="text"
                                placeholder="Enter category name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="category-form-group">
                            <label>Description</label>
                            <textarea
                                rows="3"
                                placeholder="Enter category description"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="category-form-group">
                            <label>Image URL</label>
                            <input
                                type="text"
                                placeholder="Paste image URL"
                                value={image}
                                onChange={e => setImage(e.target.value)}
                                required
                            />
                        </div>

                        {image && (
                            <div className="category-image-preview">
                                <img
                                    src={image}
                                    alt="Category Preview"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = placeholder;
                                    }}
                                />
                            </div>
                        )}

                        <div className="category-form-actions">
                            <button type="submit" className="category-save-btn">
                                {editId ? "Update Category" : "Save Category"}
                            </button>

                            <button
                                type="button"
                                className="category-cancel-btn"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="category-grid">
                {categories.map(category => (
                    <div className="category-item" key={category._id}>
                        <img
                            src={category.image || placeholder}
                            alt={category.name}
                            className="category-item-image"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = placeholder;
                            }}
                        />

                        <div className="category-item-body">
                            <h5>{category.name}</h5>
                            <p>{category.description || "No description available."}</p>

                            <div className="category-item-actions">
                                <button onClick={() => handleEdit(category)}>
                                    Edit
                                </button>

                                <button onClick={() => onDeleteCategory(category._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {categories.length === 0 && (
                <p className="category-empty">No categories found.</p>
            )}
        </div>
    );
}

export default CategoriesOverview;
