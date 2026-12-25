
import React, { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import AdminSearchBar from "./AdminSearchBar";

const ProductsOverview = ({
    products = [],
    loading = false,
    onSaveProduct,
    onDeleteProduct
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState([]);

    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");

    const [editingProductId, setEditingProductId] = useState(null);

    // Fetch Categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/categories");
                const data = await res.json();

                setCategories(data.categories || []);
            } catch (error) {
                console.log(error);
            }
        };

        fetchCategories();
    }, []);

    const filteredProducts = products.filter((product) =>
        `${product.name || ""} ${product.category || ""}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase().trim())
    );

    // Reset Form
    const resetForm = () => {
        setProductName("");
        setCategory("");
        setPrice("");
        setStock("");
        setImage("");
        setDescription("");
        setEditingProductId(null);
    };

    // Open Add Modal
    const handleAddProduct = () => {
        resetForm();
        setShowModal(true);
    };

    // Open Edit Modal
    const handleEditProduct = (product) => {
        setEditingProductId(product._id);
        setProductName(product.name || "");
        setCategory(product.category || "");
        setPrice(String(product.price ?? ""));
        setStock(String(product.stock ?? ""));
        setImage(product.image || "");
        setDescription(product.description || "");

        setShowModal(true);
    };

    // Add / Update Product
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            name: productName,
            category,
            price: Number(price),
            stock: Number(stock),
            image,
            description
        };

        try {
            setSaving(true);

            await onSaveProduct(productData, editingProductId);

            resetForm();
            setShowModal(false);
        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    };

    // Delete Product
    const handleDeleteProduct = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (confirmDelete) {
            onDeleteProduct(id);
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

                <div className="admin-products-header mb-0">
                    <div className="navbar-page-heading pb-0">
                        <p>STYLEAURA ADMIN PANEL</p>
                        <h3>Products Management</h3>
                        <span>Manage your website Products add, edit and delete products.</span>
                    </div>

                    <button
                        className="navbar-add-btn"
                        onClick={handleAddProduct}
                    >
                        <FaPlus />
                        Add Product
                    </button>
                </div>

                <AdminSearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                />

                <div className="admin-table-wrapper">
                    <table className="admin-products-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="8">Loading products...</td>
                                </tr>
                            ) : filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan="8">
                                        {searchTerm.trim()
                                            ? "No matching products found"
                                            : "No products found"}
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product, index) => (
                                    <tr key={product._id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <img
                                                className="admin-product-image"
                                                src={product.image}
                                                alt={product.name}
                                            />
                                        </td>

                                        <td className="admin-product-name">
                                            {product.name}
                                        </td>

                                        <td>
                                            <span className="admin-category-tag">
                                                {product.category}
                                            </span>
                                        </td>

                                        <td>
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </td>

                                        <td>{product.stock}</td>

                                        <td>
                                            <span
                                                className={`admin-stock-status ${
                                                    product.stock > 0
                                                        ? "in-stock"
                                                        : "out-stock"
                                                }`}
                                            >
                                                {product.stock > 0
                                                    ? "In Stock"
                                                    : "Out of Stock"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="admin-table-actions">

                                                <button
                                                    className="admin-action-button"
                                                    onClick={() => handleEditProduct(product)}
                                                    title="Edit product"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    className="admin-action-button delete"
                                                    onClick={() => handleDeleteProduct(product._id)}
                                                    title="Delete product"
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

            {/* Add / Edit Product Modal */}

            {showModal && (
                <div className="admin-modal-backdrop">

                    <div className="admin-product-modal">

                        <div className="admin-modal-header">
                            <h2>
                                {editingProductId
                                    ? "Edit Product"
                                    : "Add New Product"}
                            </h2>

                            <button
                                type="button"
                                className="admin-modal-close"
                                onClick={handleCloseModal}
                                aria-label="Close modal"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Product Name</label>
                            <input
                                type="text"
                                value={productName}
                                onChange={(e) => setProductName(e.target.value)}
                                placeholder="Enter product name"
                                required
                            />

                            <label>Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            >
                                <option value="">Select category</option>

                                {category && !categories.some(
                                    (item) => item.name === category
                                ) && (
                                    <option value={category}>{category}</option>
                                )}

                                {categories.map((item) => (
                                    <option key={item._id} value={item.name}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>

                            <div className="row g-3">

                                <div className="col-6">
                                    <label>Price (₹)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        placeholder="Enter price"
                                        required
                                    />
                                </div>

                                <div className="col-6">
                                    <label>Stock</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={stock}
                                        onChange={(e) => setStock(e.target.value)}
                                        placeholder="Quantity"
                                        required
                                    />
                                </div>

                            </div>

                            <label>Product Image URL</label>
                            <input
                                type="url"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="Enter image URL"
                                required
                            />

                            <label>Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter product description"
                                rows="3"
                            />

                            <button
                                type="submit"
                                className="admin-add-button w-100 mt-4"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingProductId
                                        ? "Save Changes"
                                        : "Add Product"}
                            </button>

                        </form>

                    </div>

                </div>
            )}
        </>
    );
};

export default ProductsOverview;
