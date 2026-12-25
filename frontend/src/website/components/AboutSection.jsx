
import React, { useState, useEffect } from "react";

const AboutSection = () => {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/about");
        const data = await res.json();

        if (data.success) {
          setAbout(data.about);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchAbout();
  }, []);

  if (!about) return null;

  return (
    <section className="about-section">

      <div className="about-content">

        <h2>
          {about.heading}
        </h2>

        <p>
          {about.description}
        </p>

        <a href={about.buttonLink} className="about-button">
          {about.buttonText}
        </a>

      </div>

    </section>
  );
};

export default AboutSection;
