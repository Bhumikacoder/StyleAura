
import React, { useEffect, useState } from "react";
import { FaInstagram } from "react-icons/fa";

const InstagramSection = () => {
  const [instagramImages, setInstagramImages] = useState([]);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/instagram")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setInstagramImages(data.instagram.images);
        }
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <section className="instagram-section">
      <div className="container-fluid px-4 px-md-5">
        <div className="instagram-heading text-center">
          <p className="instagram-label mb-2">
            ✦ FOLLOW OUR JOURNEY
          </p>

          <h2>Style looks better <em>together.</em></h2>

          <a
            href="https://www.instagram.com/"
            className="instagram-handle"
            rel="noreferrer"
            target="_blank"
          >
            <FaInstagram /> @styleaura
          </a>
        </div>

        <div className="row g-2 g-md-3">
          {instagramImages.map((image, index) => (
            <div className="col-6 col-md-4 col-lg-2" key={index}>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="instagram-card d-block position-relative overflow-hidden"
              >
                <img src={image} alt="StyleAura fashion inspiration" />

                <div className="instagram-overlay">
                  <FaInstagram />
                </div>
              </a>
            </div>
          ))}
        </div>

        <p className="instagram-bottom-text text-center mb-0">
          SHARE YOUR STYLE WITH US · #STYLEAURA
        </p>
      </div>
    </section>
  );
};

export default InstagramSection;
