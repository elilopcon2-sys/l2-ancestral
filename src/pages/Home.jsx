import React from 'react'
import Hero from "../components/home/Hero"
import CategoryPreview from '../components/home/CategoryPreview'
import FeaturedProducts from '../components/home/FeaturedProducts'

const Home = () => {
  return (
    <main className="max-w-6xl mx-auto px-6">

      <Hero />

      <CategoryPreview/>

      <FeaturedProducts/>

    </main>
  )
}

export default Home