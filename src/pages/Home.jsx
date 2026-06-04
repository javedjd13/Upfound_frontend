import HomeNav from "../components/home/HomeNav";
import HeroSection from "../components/home/HeroSection";
import AboutUs from "../components/home/AboutUs";
import JourneySection from "../components/home/JourneySection";
import WhyUpfound from "../components/home/WhyUpfound";

import Footer from "../components/home/Footer";
import LoginModal from "../components/modals/LoginModal";
import { useState, useEffect } from "react";

const Home = ({ showModal, setShowModal }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Clean up on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, [showModal]);

  return (
    <div className="flex flex-col w-full">
      <HomeNav setShowLoginModal={setShowLoginModal} />
      <HeroSection setShowLoginModal={setShowLoginModal} />
      <AboutUs />
      <JourneySection />
      <WhyUpfound />
      <Footer
        showModal={showModal}
        setShowModal={setShowModal}
        setShowLoginModal={setShowLoginModal}
      />
      {showLoginModal && <LoginModal setShowLoginModal={setShowLoginModal} />}
    </div>
  );
};

export default Home;
