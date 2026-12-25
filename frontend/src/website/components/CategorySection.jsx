
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const CategorySection = () => {
    const [categories, setCategories] = useState([]);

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

    return (
        <section className="category-section container-fluid px-4 px-md-5 py-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <p className="category-label mb-2">EXPLORE OUR COLLECTION</p>
                    <h2 className="category-heading mb-0">Shop by Category</h2>
                </div>

                <div className="d-flex gap-2">
                    <button className="category-arrow">
                        <FaArrowLeft />
                    </button>

                    <button className="category-arrow">
                        <FaArrowRight />
                    </button>
                </div>
            </div>

            <div className="row g-4">
                {categories.map((category) => (
                    <div className="col-6 col-lg-3" key={category._id}>
                        <Link
                            to={`/shop/category/${category.name.toLowerCase().trim().replace(/\s+/g, "-")}`}
                            className="text-decoration-none"
                        >
                            <div className="category-card position-relative overflow-hidden">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-100 h-100"
                                />

                                <div className="category-overlay position-absolute bottom-0 start-0 w-100 p-3 p-md-4">
                                    <h4>{category.name}</h4>
                                    <span>Explore Collection →</span>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategorySection;
