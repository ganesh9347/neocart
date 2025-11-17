import React from 'react'
import Hero from '../components/Hero.jsx'
import LatestCollection from '../components/LatestCollection.jsx'
import Bestsellers from '../components/Bestsellers.jsx'
import OurPolicy from '../components/OurPolicy.jsx'

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <Bestsellers />
      <OurPolicy />
    </div>
  )
}

export default Home
