
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const defaultSlides = [
    {
        title: "Discover Your Signature Style",
        subtitle: "Elegance in every detail.",
        label: "NEW SEASON · 2026",
        button: "Explore Collection",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=90"
    },
    {
        title: "Elegance Made for Every Occasion",
        subtitle: "Celebrate every moment beautifully.",
        label: "THE FESTIVE EDIT",
        button: "Shop Festive Wear",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=2000&q=90"
    },
    {
        title: "A New Season, A New You",
        subtitle: "Find the style that feels like you.",
        label: "LATEST COLLECTION",
        button: "Discover More",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=90"
    }
];

const Hero = () => {

    const [currentSlide, setCurrentSlide] = useState(0);
    const [slides, setSlides] = useState(defaultSlides);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await fetch(
                    "https://styleaura-backend-flqa.onrender.com/api/banners"
                );

                const data = await response.json();

                if (response.ok && Array.isArray(data.banners)) {
                    setSlides(data.banners.length > 0 ? data.banners : defaultSlides);
                    setCurrentSlide(0);
                }

            } catch (error) {
                console.log("Banners fetch error:", error);
            }
        };

        fetchBanners();
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) =>
            slides.length > 0 ? (prev + 1) % slides.length : 0
        );
    };

    const prevSlide = () => {
        setCurrentSlide((prev) =>
            slides.length > 0
                ? (prev - 1 + slides.length) % slides.length
                : 0
        );
    };

    useEffect(() => {
        if (slides.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const slide = slides[currentSlide];

    if (!slide) return null;

    return (
        <section className="hero position-relative overflow-hidden">

            <img
                key={slide.image}
                src={slide.image}
                alt="Style Aura Fashion Collection"
                className="hero-image w-100 h-100"
            />

            <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>

            <button className="hero-arrow left-arrow" onClick={prevSlide}>
                <FaArrowLeft />
            </button>

            <div className="hero-content position-absolute top-50" key={currentSlide}>
                <p className="hero-label">{slide.label}</p>

                <h1>{slide.title}</h1>

                <p className="hero-subtitle">{slide.subtitle}</p>

                <button className="hero-button btn rounded-pill">
                    {slide.button} <span>→</span>
                </button>
            </div>

            <button className="hero-arrow right-arrow" onClick={nextSlide}>
                <FaArrowRight />
            </button>

            <div className="hero-bottom">

                <span>
                    0{currentSlide + 1} / 0{slides.length}
                </span>

                <div className="hero-progress">

                    {slides.map((item, index) => (
                        <button
                            key={item._id || index}
                            className={currentSlide === index ? "progress-active" : ""}
                            onClick={() => setCurrentSlide(index)}
                        ></button>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default Hero;
