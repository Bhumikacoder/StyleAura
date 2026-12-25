import React from "react";
import AboutHero from "../components/AboutHero";
import AboutStory from "../components/AboutStory";
import AboutSection from "../components/AboutSection";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <AboutHero />
      <AboutStory />
      <AboutSection />
      <Footer />
    </>
  );
};

export default AboutPage;