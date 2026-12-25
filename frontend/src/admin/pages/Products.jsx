
import React, { useState, useEffect } from "react";

import AdminSidebar from "../components/AdminSidebar";
import ProductsOverview from "../components/ProductsOverview";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    // Get Products
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                "https://styleaura-backend-flqa.onrender.com/api/products",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Products fetch failed");
            }

            setProducts(data.products || []);
            console.log("Fetched Products:", data.products);

        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Add / Update Product
    const handleSaveProduct = async (productData, editingProductId) => {
        const url = editingProductId
            ? `https://styleaura-backend-flqa.onrender.com/api/products/${editingProductId}`
            : "https://styleaura-backend-flqa.onrender.com/api/products/add";

        const response = await fetch(url, {
            method: editingProductId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(productData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
        }

        alert(
            editingProductId
                ? "Product Updated Successfully!"
                : "Product Added Successfully!"
        );

        await fetchProducts();
    };

    // Delete Product
    const handleDeleteProduct = async (id) => {
        try {
            const response = await fetch(
                `https://styleaura-backend-flqa.onrender.com/api/products/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Product delete failed");
            }

            alert("Product Deleted Successfully!");

            await fetchProducts();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="admin-layout">

            <AdminSidebar />

            <main className="admin-main">

                <section className="admin-content">

                    <ProductsOverview
                        products={products}
                        loading={loading}
                        onSaveProduct={handleSaveProduct}
                        onDeleteProduct={handleDeleteProduct}
                    />

                </section>

            </main>

        </div>
    );
};

export default Products;
