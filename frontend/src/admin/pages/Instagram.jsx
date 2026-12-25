
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import InstagramOverview from "../components/InstagramOverview";

const Instagram = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">

        <InstagramOverview />
      </main>
    </div>
  );
};

export default Instagram;
