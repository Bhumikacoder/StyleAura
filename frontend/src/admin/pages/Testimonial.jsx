
import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import TestimonialOverview from "../components/TestimonialOverview";

const Testimonial = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">

        <TestimonialOverview />
      </main>
    </div>
  );
};

export default Testimonial;
