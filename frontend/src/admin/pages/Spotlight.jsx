
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import SpotlightOverview from "../components/SpotlightOverview";

const Spotlight = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">

        <SpotlightOverview />
      </main>
    </div>
  );
};

export default Spotlight;
