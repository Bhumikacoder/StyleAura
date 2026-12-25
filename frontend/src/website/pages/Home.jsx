import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import Marquee from '../components/Marquee'
import CategorySection from '../components/CategorySection'
import VideoSection from '../components/VideoSection'
import FeaturedProduct from '../components/FeaturedProduct'
import BrandStory from '../components/BrandStory'
import InstagramSection from '../components/InstagramSection'
import Footer from '../components/Footer'

export const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <CategorySection />
      <VideoSection />
      <FeaturedProduct />
      <Marquee />
      <BrandStory />
      <InstagramSection />
      <Footer />
    </>
  )
}
