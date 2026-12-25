
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./website/pages/Home";
import Shop from "./website/pages/Shop";
import AdminDashboard from "./admin/components/AdminDashboard";
import AdminProducts from "./admin/pages/Products";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminBanners from "./admin/pages/Banners";
import Categories from "./admin/pages/Categories";
import About from "./admin/pages/About";
import Video from "./admin/pages/Video";
import Spotlight from "./admin/pages/Spotlight";
import Testimonial from "./admin/pages/Testimonial";
import Instagram from "./admin/pages/Instagram";
import Footer from "./admin/pages/Footer";
import Navbar from "./admin/pages/Navbar";
import AdminShop from "./admin/pages/Shop";
import AboutPage from "./website/pages/Aboutpage ";
import Collections from "./website/pages/Collections";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/admin/login" element={<AdminLogin />} />

                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/banners" element={<AdminBanners />} />
                <Route path="/admin/categories" element={<Categories  />} />
                <Route path="/admin/about" element={<About />} />
                <Route path="/admin/video" element={<Video />} />
                <Route path="/admin/spotlight" element={<Spotlight />} />
                <Route path="/admin/testimonial" element={<Testimonial />} />
                <Route path="/admin/social" element={<Instagram />} />
                <Route path="/admin/footer" element={<Footer />} />
                <Route path="/admin/navbar" element={<Navbar />} />
                <Route path="/admin/shop" element={<AdminShop />} />

                <Route path="/shop/category/:categorySlug" element={<Shop />} />
                <Route path="/shop/:section?" element={<Shop />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/collections" element={<Collections />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
