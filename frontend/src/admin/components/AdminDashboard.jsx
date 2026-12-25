
import React, { useState, useEffect } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminStats from "./AdminStats";

const AdminDashboard = () => {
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

        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="admin-layout">

            <AdminSidebar />

            <main className="admin-main">

                <section className="admin-content">

                    <div className="admin-welcome">
                        <div>
                            <h1>Welcome Back, Admin! 👋</h1>
                            <p>Here's what's happening with your store today.</p>
                        </div>

                        <span className="admin-date">
                            StyleAura Dashboard
                        </span>
                    </div>

                    <AdminStats totalProducts={products.length} />

                </section>

            </main>

        </div>
    );
};

export default AdminDashboard;
