import React from "react";
import { FaSearch } from "react-icons/fa";

const AdminSearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="admin-search mb-3">
            <FaSearch />

            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    );
};

export default AdminSearchBar;