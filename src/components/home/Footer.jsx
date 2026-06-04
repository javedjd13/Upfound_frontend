import React from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router";
import { LuDot } from "react-icons/lu";
import upfound from "../../assets/upfound.png";
import ellipse from "../../assets/ellipse-1.svg";
import { FaArrowUp } from "react-icons/fa6";

const Footer = ({ showModal, setShowModal, setShowLoginModal }) => {
  const handleModalOpen = () => {
    // console.log("modal")
    setShowModal(!showModal);
  };

  const handleClick = () => {
    setShowLoginModal(true);
  };

  return (
    <div className="bg-black-100 text-white-100 relative overflow-hidden">
      <div className="xmd:w-[88%] w-[92%] mx-auto pt-10 sm:pt-16 pb-8 flex flex-col gap-y-8 sm:gap-y-10  relative z-[200] ">
        <p className="uppercase text-center text-base xs:text-lg sm:text-xl md:text-2xl font-medium ">
          HAVE SOMETHING IN MIND?
        </p>

        <h1 className="text-2xl xs:text-3xl sm:text-4xl smd:text-5xl xl:text-[64px] font-semibold text-center">
          Ready to build or join a Startup?
        </h1>

        {/* ---- btn grp ----- */}

        <div className="flex flex-col xs:flex-row items-center justify-center gap-y-6 gap-x-6 smd:gap-x-8 lg:gap-x-12 lg:mt-4">
          <button
            onClick={handleClick}
            className="cta-btn-home hover:scale-105 xs:hover:scale-110 transition-all duration-300 text-sm xs:text-base py-2 px-4 sm:px-6 flex gap-x-2 w-[220px] xs:w-max  justify-center items-center">
            <span>Create your profile</span>
            <span>
              <MdArrowOutward />
            </span>
          </button>

          <button
            onClick={handleClick}
            className=" hover:scale-105 xs:hover:scale-110 transition-all duration-300 text-sm xs:text-base py-2 px-4 sm:px-6  flex gap-x-2 border border-gradient-orange-100 rounded-[32px] bg-black-100 w-[220px] xs:w-max  justify-center items-center ">
            <span>Explore the community</span>
            <span>
              <MdArrowOutward />
            </span>
          </button>
        </div>

        {/* ------ social links ----- */}
        <div className="flex flex-col gap-y-4 xs:gap-y-2  text-sm xs:text-lg font-normal lg:mt-4 ">
          <div className="flex justify-center gap-x-6 xs:gap-x-1 sm:gap-x-2">
            <div onClick={handleModalOpen}>
              <a
                // href="/"

                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300 cursor-pointer">
                Email
              </a>
            </div>

            <span className="xs:flex hidden text-2xl sm:text-4xl ">
              <LuDot />
            </span>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Instagram
              </Link>
            </div>

            <span className="xs:flex hidden text-2xl sm:text-4xl">
              <LuDot />
            </span>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Facebook
              </Link>
            </div>

            <span className="xs:flex hidden text-2xl sm:text-4xl">
              <LuDot />
            </span>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Linkedin
              </Link>
            </div>
          </div>

          <div className="flex justify-center items-center gap-x-6 xs:gap-x-1 sm:gap-x-2">
            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                About
              </Link>
            </div>

            <span className="xs:flex hidden text-2xl sm:text-4xl">
              <LuDot />
            </span>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                FAQ
              </Link>
            </div>

            <span className="xs:flex hidden text-2xl sm:text-4xl">
              <LuDot />
            </span>

            <div onClick={handleModalOpen}>
              <Link
                to="/contact-us"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Contact
              </Link>
            </div>
          </div>

          <div className="flex xs:hidden justify-center items-center gap-x-6 xs:gap-x-1 sm:gap-x-2">
            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Terms & Conditions
              </Link>
            </div>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        {/* ---- footer --- */}

        <div className="border-t border-lightgray-icon flex w-full mx-auto justify-center xs:justify-between items-center py-4 overflow-hidden">
          <Link to="/">
            <div className="w-[120px] xs:w-[150px] sm:w-[180px] xmd:w-[200px]">
              <img
                src={upfound}
                alt="upfound-logo"
                className="w-full object-cover"
              />
            </div>
          </Link>

          <div className="hidden xs:flex gap-x-3 xs:gap-x-4 md:gap-x-6 text-[12px] xs:text-sm sm:text-base xmd:text-lg font-semibold">
            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Terms & Conditions
              </Link>
            </div>

            <div onClick={handleModalOpen}>
              <Link
                to="/"
                className="text-white-100 hover:text-gradient-orange-100 transition-all duration-300">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ----- ellipse for mobile ----- */}
      <div className="w-[180px] flex xs:hidden  absolute top-2 right-[-20px] z-[100]">
        <img src={ellipse} alt="ellipse" className="w-full object-cover" />
      </div>

      {/* ------ scroll to top ---- */}
      {/* <div
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="absolute z-[220]  w-[42px] h-[42px] md:w-[50px] md:h-[50px]  lg:w-[62px] lg:h-[62px] xl:w-[72px] xl:h-[72px] border border-white-100 text-white rounded-[12px] md:rounded-[16px] text-lg md:text-xl lg:text-2xl hidden sm:flex justify-center items-center bottom-34 md:bottom-40 right-10 xmd:right-20 cursor-pointer"
      >
        <FaArrowUp />
      </div> */}
    </div>
  );
};

export default Footer;
