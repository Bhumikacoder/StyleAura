import React, { useEffect, useState } from "react";

const SpotlightOverview = () => {
  const [spotlight, setSpotlight] = useState({ heading: "", newsItems: [] });

  useEffect(() => {
    const fetchSpotlight = async () => {
      try {
        const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/spotlight", {
          credentials: "include"
        });
        const data = await res.json();
        if (data.success) setSpotlight(data.spotlight);
      } catch (error) {
        console.log(error);
      }
    };
    fetchSpotlight();
  }, []);

  const handleChange = (e) =>
    setSpotlight({ ...spotlight, [e.target.name]: e.target.value });

  const handleNewsChange = (index, e) => {
    const updatedItems = [...spotlight.newsItems];
    updatedItems[index] = {
      ...updatedItems[index],
      [e.target.name]: e.target.value
    };
    setSpotlight({ ...spotlight, newsItems: updatedItems });
  };

  const addNews = () =>
    setSpotlight({
      ...spotlight,
      newsItems: [...spotlight.newsItems, { date: "", title: "" }]
    });

  const deleteNews = (index) =>
    setSpotlight({
      ...spotlight,
      newsItems: spotlight.newsItems.filter((_, i) => i !== index)
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/spotlight", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(spotlight)
      });
      const data = await res.json();

      if (data.success) {
        setSpotlight(data.spotlight);
        alert("Spotlight Updated Successfully!");
      } else alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="spotlight-overview">
      <div className="spotlight-page-heading">
        <p>WEBSITE CONTENT</p>
        <h3>Spotlight Management</h3>
        <span>Manage your website spotlight heading and news items.</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="spotlight-settings-card">
          <h5 className="spotlight-card-heading">Section Details</h5>

          <div className="spotlight-form-group">
            <label>Section Heading</label>
            <input
              type="text"
              name="heading"
              value={spotlight.heading}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        </div>

        <div className="spotlight-news-header">
          <div>
            <h5>News Items</h5>
            <p>Add and manage the news displayed on your website.</p>
          </div>
          <button type="button" className="spotlight-add-btn" onClick={addNews}>
            + Add News
          </button>
        </div>

        {spotlight.newsItems.map((item, index) => (
          <div className="spotlight-news-card" key={item._id || index}>
            <div className="spotlight-news-title">
              <h6>News {index + 1}</h6>
              <button
                type="button"
                className="spotlight-delete-btn"
                onClick={() => deleteNews(index)}
              >
                Delete
              </button>
            </div>

            <div className="spotlight-form-group">
              <label>Date</label>
              <input
                type="text"
                name="date"
                value={item.date || ""}
                onChange={(e) => handleNewsChange(index, e)}
                className="form-control"
              />
            </div>

            <div className="spotlight-form-group">
              <label>News Title</label>
              <textarea
                name="title"
                value={item.title || ""}
                onChange={(e) => handleNewsChange(index, e)}
                className="form-control"
                rows="2"
              />
            </div>
          </div>
        ))}

        <div className="spotlight-save-area">
          <button type="submit" className="spotlight-save-btn">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default SpotlightOverview;