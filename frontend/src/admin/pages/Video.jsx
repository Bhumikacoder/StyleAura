
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import VideoOverview from "../components/VideoOverview";

const Video = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">

        <VideoOverview />
      </main>
    </div>
  );
};

export default Video;
