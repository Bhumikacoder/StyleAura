
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import FooterOverview from "../components/FooterOverview";

const Footer = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <div className="admin-welcome">
          <h2>Manage Footer</h2>
          <p>Update your website footer details and links.</p>
        </div>

        <FooterOverview />
      </main>
    </div>
  );
};

export default Footer;
