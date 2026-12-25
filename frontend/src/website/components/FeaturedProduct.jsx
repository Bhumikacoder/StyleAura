
import React, { useRef, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import ProductCard from "./ProductCard";

const FeaturedProduct = () => {

    const slideRef = useRef(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "https://styleaura-backend-flqa.onrender.com/api/products"
                );

                const data = await response.json();

                if (response.ok) {
                    setProducts(data.products || []);
                }

            } catch (error) {
                console.log("Products fetch error:", error);
            }
        };

        fetchProducts();
    }, []);

    const scrollProducts = (direction) => {
        if (slideRef.current) {
            slideRef.current.scrollBy({
                left: direction === "left" ? -320 : 320,
                behavior: "smooth"
            });
        }
    };

    return (
        <section className="featured-section py-5 shadow p-3 mb-5 rounded-3">
            <div className="container-fluid px-4 px-md-5">

                <div className="d-flex justify-content-between align-items-end mb-4">
                    <div>
                        <p className="featured-label mb-2">
                            CURATED JUST FOR YOU
                        </p>

                        <h2 className="featured-heading mb-0">
                            Our Featured Pieces
                        </h2>
                    </div>

                    <div className="d-flex gap-2">
                        <button
                            className="product-arrow"
                            onClick={() => scrollProducts("left")}
                            aria-label="Previous products"
                        >
                            <FaArrowLeft />
                        </button>

                        <button
                            className="product-arrow"
                            onClick={() => scrollProducts("right")}
                            aria-label="Next products"
                        >
                            <FaArrowRight />
                        </button>
                    </div>
                </div>

                <div className="product-slider d-flex gap-4" ref={slideRef}>
                    {products.map((product) => (
                        <div className="product-slide" key={product._id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FeaturedProduct;
