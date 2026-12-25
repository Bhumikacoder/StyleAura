import React from "react";
import {
    FaBox,
    FaThLarge,
    FaShoppingCart,
    FaUsers
} from "react-icons/fa";

const AdminStats = ({ totalProducts }) => {
    return (
        <div className="row g-3 admin-stats">

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="admin-stat-card">
                    <div className="admin-stat-icon">
                        <FaBox />
                    </div>
                    <div>
                        <h2>{totalProducts}</h2>
                        <p>Total Products</p>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="admin-stat-card">
                    <div className="admin-stat-icon">
                        <FaThLarge />
                    </div>
                    <div>
                        <h2>08</h2>
                        <p>Categories</p>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="admin-stat-card">
                    <div className="admin-stat-icon">
                        <FaShoppingCart />
                    </div>
                    <div>
                        <h2>356</h2>
                        <p>Total Orders</p>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="admin-stat-card">
                    <div className="admin-stat-icon">
                        <FaUsers />
                    </div>
                    <div>
                        <h2>2.4K</h2>
                        <p>Total Customers</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AdminStats;