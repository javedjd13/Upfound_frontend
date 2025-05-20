import React from 'react'
import HomeNav from '../components/home/HomeNav'
import HeroSection from '../components/home/HeroSection'

const Home = () => {
  return (
    <div className='flex flex-col w-full'>
    <HomeNav/>
    <HeroSection/>
    </div>
  )
}

export default Home;