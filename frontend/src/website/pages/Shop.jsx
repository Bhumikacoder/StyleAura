
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const slugify = (name) =>
    name?.toLowerCase().trim().replace(/\s+/g, "-");

const Shop = () => {
    const { section, categorySlug } = useParams();

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [shop, setShop] = useState({});
    const [loading, setLoading] = useState(true);

    const [category, setCategory] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("newest");

    // Fetch Products, Categories and Shop Settings
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productRes, categoryRes, shopRes] = await Promise.all([
                    fetch("https://styleaura-backend-flqa.onrender.com/api/products"),
                    fetch("https://styleaura-backend-flqa.onrender.com/api/categories"),
                    fetch("https://styleaura-backend-flqa.onrender.com/api/shop")
                ]);

                const productData = await productRes.json();
                const categoryData = await categoryRes.json();
                const shopData = await shopRes.json();

                if (productRes.ok) setProducts(productData.products || []);
                if (categoryRes.ok) setCategories(categoryData.categories || []);
                if (shopRes.ok) setShop(shopData.shop || {});

            } catch (error) {
                console.log("Shop Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Reset Filters when URL changes
    useEffect(() => {
        setCategory("All");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("newest");
    }, [section, categorySlug]);

    // Find Category from URL
    const currentCategory = categories.find(
        (item) => slugify(item.name) === categorySlug
    );

    // Section Details
    const sectionDetails = {
        "new-arrivals": shop.newArrivals,
        "ethnic-collection": shop.ethnicCollection,
        "everyday-styles": shop.everydayStyles
    };

    const currentSection = sectionDetails[section];

    // Page Heading
    const title = categorySlug
        ? currentCategory?.name || categorySlug.split("-").map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(" ")
        : category !== "All"
            ? category
            : currentSection?.title || shop.mainTitle || "Shop All";

    const description = categorySlug
        ? currentCategory?.description || `Explore our ${title} collection.`
        : category !== "All"
            ? `Explore our ${category} collection.`
            : currentSection?.description || shop.mainDescription || "Discover styles that feel beautifully you.";

    const bannerImage = categorySlug
        ? currentCategory?.image
        : category === "All" ? currentSection?.bannerImage : "";

    // Price Validation
    const invalidPrice =
        (minPrice !== "" && Number(minPrice) < 0) ||
        (maxPrice !== "" && Number(maxPrice) < 0) ||
        (minPrice !== "" && maxPrice !== "" &&
        Number(minPrice) > Number(maxPrice));

    // Filter Products
let filteredProducts = products.filter((product) => {
    const productCategory = product.category?.toLowerCase().trim();
    const price = Number(product.price);

    // Category Filter
    if (category !== "All") {
        if (productCategory !== category.toLowerCase().trim()) {
            return false;
        }
    } else if (categorySlug && category === "All") {
        // Dynamic Category Page Filter
        const selectedCategory = currentCategory?.name ||
            categorySlug.replace(/-/g, " ");

        if (productCategory !== selectedCategory.toLowerCase().trim()) {
            return false;
        }
    } else {
        // Section Filter
        if (section === "ethnic-collection" &&
            productCategory !== "ethnic wear") {
            return false;
        }

        if (section === "everyday-styles" &&
            !["casual wear", "western wear"].includes(productCategory)) {
            return false;
        }
    }

    // Minimum Price Filter
    if (minPrice !== "" && price < Number(minPrice)) return false;

    // Maximum Price Filter
    if (maxPrice !== "" && price > Number(maxPrice)) return false;

    return true;
});

    // Sorting
    if (sortBy === "low") {
        filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "high") {
        filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
        filteredProducts.sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );
    }

    // Clear Filters
    const clearFilters = () => {
        setCategory("All");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("newest");
    };

    return (
        <div className="shop-page pb-0">
        <Navbar />

            <div className="container py-5">

                {/* Shop Heading */}
                <div className="shop-heading text-center pt-5">
                    <p className="shop-label">STYLEAURA COLLECTION</p>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                {/* Banner */}
                {bannerImage && (
                    <div className="shop-banner my-4">
                        <img
                            src={bannerImage}
                            alt={title}
                            className="img-fluid w-100"
                        />
                    </div>
                )}

                {/* Shop Tabs */}
                <div className="shop-tabs">
                    <Link to="/shop" className={!section && !categorySlug ? "active" : ""}>
                        All Products
                    </Link>

                    <Link to="/shop/new-arrivals" className={section === "new-arrivals" ? "active" : ""}>
                        New Arrivals
                    </Link>

                    <Link to="/shop/ethnic-collection" className={section === "ethnic-collection" ? "active" : ""}>
                        Ethnic Collection
                    </Link>

                    <Link to="/shop/everyday-styles" className={section === "everyday-styles" ? "active" : ""}>
                        Everyday Styles
                    </Link>
                </div>

                {/* Filters */}
                <div className="row g-3 align-items-end mb-4">

                    {/* Category */}
                        <div className="col-md-3">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="All">All Categories</option>

                                {categories.map((item) => (
                                    <option key={item._id} value={item.name}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>


                    {/* Minimum Price */}
                    <div className="col-md-2">
                        <label className="form-label">Min Price (₹)</label>
                        <input
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="Min Price"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />
                    </div>

                    {/* Maximum Price */}
                    <div className="col-md-2">
                        <label className="form-label">Max Price (₹)</label>
                        <input
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="Max Price"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>

                    {/* Sorting */}
                    <div className="col-md-3">
                        <label className="form-label">Sort By</label>
                        <select
                            className="form-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>

                    {/* Clear Filters */}
                    <div className="col-md-2">
                        <button
                            className="btn btn-outline-dark w-100"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>
                    </div>

                </div>

                {/* Product Count */}
                <div className="mb-4">
                    <p className="shop-count mb-0">
                        {invalidPrice ? 0 : filteredProducts.length} Products
                    </p>
                </div>

                {/* Products */}
                {loading ? (
                    <p className="text-center py-5">Loading products...</p>
                ) : invalidPrice ? (
                    <p className="text-center py-5">
                        Please enter a valid price range.
                    </p>
                ) : filteredProducts.length === 0 ? (
                    <p className="text-center py-5">
                        No products found.
                    </p>
                ) : (
                    <div className="shop-product-grid">
                        {filteredProducts.map((product) => (
                            <div key={product._id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                )}

            </div>
            <Footer />
        </div>

        
    );
};

export default Shop;
