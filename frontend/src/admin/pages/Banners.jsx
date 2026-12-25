
import React, { useState, useEffect, useRef } from "react";
import AdminSidebar from "../components/AdminSidebar";
import BannersOverview from "../components/BannersOverview";

const defaultBanners = [
    {
        title: "Discover Your Signature Style",
        subtitle: "Elegance in every detail.",
        label: "NEW SEASON · 2026",
        button: "Explore Collection",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=90"
    },
    {
        title: "Elegance Made for Every Occasion",
        subtitle: "Celebrate every moment beautifully.",
        label: "THE FESTIVE EDIT",
        button: "Shop Festive Wear",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=2000&q=90"
    },
    {
        title: "A New Season, A New You",
        subtitle: "Find the style that feels like you.",
        label: "LATEST COLLECTION",
        button: "Discover More",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=90"
    }
];

const Banners = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(false);
    const hasFetched = useRef(false);

    const fetchBanners = async () => {
    try {
        setLoading(true);

        const response = await fetch("https://styleaura-backend-flqa.onrender.com/api/banners");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch banners");
        }

        const existingBanners = data.banners || [];

        const missingBanners = defaultBanners.filter(
            (defaultBanner) =>
                !existingBanners.some(
                    (banner) => banner.title === defaultBanner.title
                )
        );

        for (const banner of missingBanners) {
            const saveResponse = await fetch(
                "https://styleaura-backend-flqa.onrender.com/api/banners/add",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(banner)
                }
            );

            const saveData = await saveResponse.json();

            if (!saveResponse.ok) {
                throw new Error(saveData.message || "Default banner save failed");
            }
        }

        const updatedResponse = await fetch(
            "https://styleaura-backend-flqa.onrender.com/api/banners"
        );

        const updatedData = await updatedResponse.json();

        if (!updatedResponse.ok) {
            throw new Error(updatedData.message || "Failed to refresh banners");
        }

                setBanners(updatedData.banners || []);

            } catch (error) {
                alert(error.message);
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchBanners();
}, []);

    const handleSaveBanner = async (bannerData, editingBannerId) => {
        try {
            const url = editingBannerId
                ? `https://styleaura-backend-flqa.onrender.com/api/banners/${editingBannerId}`
                : "https://styleaura-backend-flqa.onrender.com/api/banners/add";

            const response = await fetch(url, {
                method: editingBannerId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(bannerData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Banner save failed");
            }

            alert(data.message);
            await fetchBanners();

        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteBanner = async (id) => {
        try {
            const response = await fetch(
                `https://styleaura-backend-flqa.onrender.com/api/banners/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Banner delete failed");
            }

            alert(data.message);
            await fetchBanners();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-main">
                <section className="admin-content">

                    <BannersOverview
                        banners={banners}
                        loading={loading}
                        onSaveBanner={handleSaveBanner}
                        onDeleteBanner={handleDeleteBanner}
                    />

                </section>
            </main>
        </div>
    );
};

export default Banners;
