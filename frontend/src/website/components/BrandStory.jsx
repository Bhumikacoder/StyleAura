
import React, { useEffect, useState, useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const stories = [
  {
    id: 1,
    label: "OUR PHILOSOPHY",
    title: "Fashion with a feeling.",
    description: "We believe style is more than what you wear. It is how you express yourself.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 2,
    label: "OUR PROMISE",
    title: "Elegance in every detail.",
    description: "Thoughtfully selected styles that bring confidence and beauty to everyday moments.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 3,
    label: "OUR INSPIRATION",
    title: "Made for your moments.",
    description: "From everyday essentials to special occasions, find pieces that feel like you.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
  }
];

const BrandStory = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [experience, setExperience] = useState("");

  const [testimonials, setTestimonials] = useState([]);

  const carouselRef = useRef(null);

  // Fetch Approved Testimonials
  const fetchTestimonials = async () => {
    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/testimonials");
      const data = await res.json();

      if (data.success) {
        setTestimonials(data.testimonials);
      }
    } catch (error) {
      console.log("Testimonials Error:", error);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const previousStory = () => {
    setActiveIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const nextStory = () => {
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  // Submit Experience
  const submitExperience = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, rating, experience })
      });

      const data = await res.json();

      if (data.success) {
        alert("Thank you! Your experience has been submitted for approval.");

        setName("");
        setRating(5);
        setExperience("");
        setShowModal(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  // Scroll Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );

    if (carouselRef.current) observer.observe(carouselRef.current);

    return () => observer.disconnect();
  }, []);

  // Auto Slide
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    }, 110000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const visibleStories = [
    stories[(activeIndex - 1 + stories.length) % stories.length],
    stories[activeIndex],
    stories[(activeIndex + 1) % stories.length]
  ];

  return (
    <section className="brand-story-section">
      <div className="container-fluid px-4 px-md-5">

        <div className="brand-story-header d-flex justify-content-between align-items-end">
          <div>
            <p className="brand-story-label mb-2">✦ THE WORLD OF STYLEAURA</p>
            <h2>More than fashion. <em>A feeling.</em></h2>
          </div>

          <div className="d-flex gap-2">
            <button className="brand-arrow" onClick={previousStory}>
              <FaArrowLeft />
            </button>

            <button className="brand-arrow" onClick={nextStory}>
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className={`brand-story-carousel ${isVisible ? "is-visible" : ""}`}
        >
          {visibleStories.map((story, index) => (
            <div
              className={`brand-story-card ${
                index === 1 ? "active" : index === 0 ? "previous" : "next"
              }`}
              key={story.id}
            >
              <img src={story.image} alt={story.title} />

              <div className="brand-story-overlay">
                <p>{story.label}</p>
                <h3>{story.title}</h3>
                <span>{story.description}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="brand-story-footer d-flex justify-content-between align-items-center">
          <span>STYLEAURA · OUR STORY</span>
          <span>0{activeIndex + 1} / 0{stories.length}</span>
        </div>

        <div className="text-center mt-4">
          <button
            className="add-experience-btn"
            onClick={() => setShowModal(true)}
          >
            Add Your Experience
          </button>
        </div>

        {/* Approved Testimonials */}
        {testimonials.length > 0 && (
          <div className="approved-testimonials">
            <div className="text-center mb-4">
              <p className="brand-story-label">CUSTOMER EXPERIENCES</p>
              <h2>Words from our customers.</h2>
            </div>

            <div className="row g-4">
              {testimonials.map((item) => (
                <div className="col-md-4" key={item._id}>
                  <div className="testimonial-card">
                    <div className="testimonial-rating">
                      {"★".repeat(item.rating)}
                      {"☆".repeat(5 - item.rating)}
                    </div>

                    <p>{item.experience}</p>
                    <h5>{item.name}</h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Modal */}
        {showModal && (
          <div className="experience-modal-overlay">
            <div className="experience-modal">
              <button
                type="button"
                className="experience-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>

              <h3>Share Your Experience</h3>
              <p>Tell us about your experience with StyleAura.</p>

              <form onSubmit={submitExperience}>
                <label>Your Rating</label>

                <div className="experience-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => setRating(star)}
                      style={{ color: star <= rating ? "#a88970" : "#ccc" }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <textarea
                  placeholder="Write your experience..."
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  rows="4"
                  required
                />

                <button type="submit">Submit Experience</button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default BrandStory;
