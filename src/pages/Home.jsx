import React from 'react'
import Hero from "../components/home/Hero"
import FeaturedProducts from '../components/home/FeaturedProducts'
import CategoryContainer from '../containers/CategoryContainer'

const Home = () => {
  return (
    <main className="max-w-6xl mx-auto px-6">

      <Hero />

      <CategoryContainer/>

      <FeaturedProducts/>

    </main>
  )
}

export default Home