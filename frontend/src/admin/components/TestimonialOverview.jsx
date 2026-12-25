import React, { useEffect, useState } from "react";

const TestimonialOverview = () => {
  const [testimonials, setTestimonials] = useState([]);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/testimonials/admin", {
        credentials: "include"
      });
      const data = await res.json();

      if (data.success) setTestimonials(data.testimonials);
      else alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`https://styleaura-backend-flqa.onrender.com/api/testimonials/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status })
      });

      const data = await res.json();

      if (data.success) {
        fetchTestimonials();
        alert(`Testimonial ${status} Successfully!`);
      } else alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTestimonial = async (id) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const res = await fetch(`https://styleaura-backend-flqa.onrender.com/api/testimonials/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json();

      if (data.success) {
        fetchTestimonials();
        alert("Testimonial Deleted Successfully!");
      } else alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="testimonial-overview">
      <div className="testimonial-page-heading">
        <p>WEBSITE CONTENT</p>
        <h3>Testimonial Management</h3>
        <span>Manage customer reviews and approval requests.</span>
      </div>

      <div className="testimonial-card">
        <div className="testimonial-card-heading">
          <div>
            <h5>Customer Testimonials</h5>
            <p>Review, approve or reject customer feedback.</p>
          </div>
          <span className="testimonial-count">
            Total: {testimonials.length}
          </span>
        </div>

        {testimonials.length === 0 ? (
          <div className="testimonial-empty">
            No testimonials submitted yet.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table testimonial-table align-middle">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Rating</th>
                  <th>Experience</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {testimonials.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td className="testimonial-name">{item.name}</td>
                    <td>
                      <span className="testimonial-stars">
                        {"★".repeat(item.rating)}
                      </span>
                    </td>
                    <td className="testimonial-experience">
                      {item.experience}
                    </td>
                    <td>
                      <span className={`testimonial-status ${item.status?.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="testimonial-actions">
                        {item.status !== "Approved" && (
                          <button
                            className="testimonial-approve"
                            onClick={() => updateStatus(item._id, "Approved")}
                          >
                            Approve
                          </button>
                        )}

                        {item.status !== "Rejected" && (
                          <button
                            className="testimonial-reject"
                            onClick={() => updateStatus(item._id, "Rejected")}
                          >
                            Reject
                          </button>
                        )}

                        <button
                          className="testimonial-delete"
                          onClick={() => deleteTestimonial(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestimonialOverview;
