
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import ShopOverview from "../components/ShopOverview";

const AdminShop = () => {
    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-main">
                <section className="admin-content">

                    <ShopOverview />
                </section>
            </main>
        </div>
    );
};

export default AdminShop;
