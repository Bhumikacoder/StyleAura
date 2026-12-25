
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import NavbarOverview from "../components/NavbarOverview";

const Navbar = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-main">
        <NavbarOverview />
      </div>
    </div>
  );
};

export default Navbar;
