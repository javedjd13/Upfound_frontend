import React from 'react'
import HomeNav from '../components/home/HomeNav'
import HeroSection from '../components/home/HeroSection'
import LoginModal from '../components/modals/LoginModal'
import {useState} from 'react'

const Home = () => {

  const [showLoginModal, setShowLoginModal] = useState(false);
  return (
    <div className='flex flex-col w-full'>
    <HomeNav setShowLoginModal={setShowLoginModal} />
    <HeroSection/>

    {
      showLoginModal && <LoginModal setShowLoginModal={setShowLoginModal} />
    }
    </div>
  )
}

export default Home;