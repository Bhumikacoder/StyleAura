
import React, { useEffect, useState } from "react";

const Marquee = () => {
  const [spotlight, setSpotlight] = useState(null);

  useEffect(() => {
    const fetchSpotlight = async () => {
      try {
        const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/spotlight");
        const data = await res.json();

        if (data.success) {
          setSpotlight(data.spotlight);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchSpotlight();
  }, []);

  if (!spotlight) return null;

  return (
    <section className="news-marquee-section">
      <h2 className="news-marquee-heading">
        {spotlight.heading}
      </h2>

      <div className="news-marquee-wrapper">
        <div className="news-marquee-track">
          {[...spotlight.newsItems, ...spotlight.newsItems].map((item, index) => (
            <div className="news-marquee-card" key={index}>
              <div className="news-marquee-date">
                {item.date}
              </div>

              <h3 className="news-marquee-title">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
