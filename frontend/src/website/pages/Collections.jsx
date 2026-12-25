
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Collections = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/categories");
                const data = await res.json();

                if (data.success) {
                    setCategories(data.categories || []);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const slugify = (name) =>
        name?.toLowerCase().trim().replace(/\s+/g, "-");

    return (
        <div className="collections-page">
            <Navbar />

            {/* Hero */}
            <section className="collections-hero">
                <p>THE STYLEAURA EDIT</p>
                <h1>Discover Your Style</h1>
                <span>
                    Explore thoughtfully curated collections designed
                    to make every moment feel special.
                </span>
            </section>

            {/* Collections */}
            <section className="collections-content container">
                <div className="collections-heading">
                    <p>EXPLORE OUR COLLECTIONS</p>
                    <h2>Find Your Perfect Style</h2>
                    <span>
                        From everyday essentials to statement pieces,
                        find something that feels uniquely you.
                    </span>
                </div>

                {loading ? (
                    <p className="text-center py-5">Loading collections...</p>
                ) : categories.length === 0 ? (
                    <p className="text-center py-5">No collections available.</p>
                ) : (
                    <div className="collections-grid">
                        {categories.map((category) => (
                            <Link
                                to={`/shop/category/${slugify(category.name)}`}
                                className="collection-card"
                                key={category._id}
                            >
                                <div className="collection-image">
                                    <img
                                        src={
                                            category.image ||
                                            "https://placehold.co/700x900/f8f3ed/49352d?text=StyleAura"
                                        }
                                        alt={category.name}
                                    />
                                </div>

                                <div className="collection-info">
                                    <div>
                                        <h3>{category.name}</h3>
                                        <p>{category.description}</p>
                                    </div>

                                    <span>Explore Collection →</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            <Footer />
        </div>
    );
};

export default Collections;
