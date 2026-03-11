import React from 'react'
import FeaturedCategories from '../components/FeaturedCategories'
import GalleryPreview from '../components/GalleryPreview'
import Hero from '../components/Hero'
import StudioIntro from '../components/StudioIntro'
import Testimonials from '../components/Testimonials'

function Home() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <StudioIntro />
      <GalleryPreview />
      <Testimonials />
    </>
  )
}

export default Home