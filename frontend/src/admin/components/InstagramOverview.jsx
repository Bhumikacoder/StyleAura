import React, { useEffect, useState } from "react";

const InstagramOverview = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/instagram")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setImages(data.instagram.images);
      })
      .catch((error) => console.log(error));
  }, []);

  const updateImage = (index, value) => {
    const updated = [...images];
    updated[index] = value;
    setImages(updated);
  };

  const addImage = () => setImages([...images, ""]);

  const deleteImage = (index) =>
    setImages(images.filter((_, i) => i !== index));

  const saveImages = async () => {
    if (images.some((image) => !image.trim())) {
      alert("Please enter all image URLs.");
      return;
    }

    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/instagram", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ images })
      });

      const data = await res.json();

      if (data.success) {
        alert("Instagram images updated successfully!");
        setImages(data.instagram.images);
      } else alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="instagram-overview">

      <div className="instagram-section-heading">
        <div className="instagram-page-heading">
        <p>WEBSITE CONTENT</p>
        <h3>Instagram Management</h3>
        <span>Manage the images displayed in your Instagram section.</span>
      </div>
        <span className="instagram-count">Total: {images.length}</span>
      </div>

      {images.length === 0 ? (
        <div className="instagram-empty">No Instagram images added yet.</div>
      ) : (
        <div className="row g-4">
          {images.map((image, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="instagram-image-card">
                <div className="instagram-image-header">
                  <h6>Image {index + 1}</h6>
                  <button
                    type="button"
                    className="instagram-delete-btn"
                    onClick={() => deleteImage(index)}
                  >
                    Delete
                  </button>
                </div>

                <div className="instagram-preview">
                  {image ? (
                    <img
                      src={image}
                      alt={`Instagram ${index + 1}`}
                    />
                  ) : (
                    <span>Image Preview</span>
                  )}
                </div>

                <div className="instagram-form-group">
                  <label>Image URL</label>
                  <input
                    type="text"
                    className="form-control"
                    value={image}
                    onChange={(e) => updateImage(index, e.target.value)}
                    placeholder="Enter image URL"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="instagram-save-area">
        <button
          type="button"
          className="instagram-add-btn"
          onClick={addImage}
        >
          + Add Image
        </button>

        <button
          type="button"
          className="instagram-save-btn"
          onClick={saveImages}
        >
          Save Images
        </button>
      </div>
    </div>
  );
};

export default InstagramOverview;
