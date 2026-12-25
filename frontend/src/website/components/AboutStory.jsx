import React, { useEffect, useState } from "react";

const AboutStory = () => {
  const [story, setStory] = useState(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/about-story");
        const data = await res.json();

        if (data.success) {
          setStory(data.story);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchStory();
  }, []);

  if (!story) return null;

  return (
    <section className="about-story">
      <div className="about-story-image">
        <img
            src={story.image || "https://cdn.shopify.com/s/files/1/0605/1135/4995/files/A_modern_fashion_editorial_cover_for_a_U.S._lifestyle_blog._A_stylish_woman_in_her_early_30s_walks_through_a_sunlit_city_street_wearing_a_neutral-toned_linen_dress_with_clean_lines_an_cc29b146-7d55-4e33-971d-84fcd3ee784d.jpg?v=1768303545"}
            alt="Our Story"
        />
        </div>

      <div className="about-story-content">
        <p>{story.subtitle}</p>
        <h2>{story.heading}</h2>
        <div>{story.description}</div>
      </div>
    </section>
  );
};

export default AboutStory;