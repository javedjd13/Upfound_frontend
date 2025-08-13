import React from "react";
import { MdArrowOutward } from "react-icons/md";
import ellipse2 from "../../assets/ellipse-2.svg";
import ellipse3 from "../../assets/ellipse-3.svg";
import heroImg from "../../assets/hero-img.png";
import { useDispatch } from "react-redux";
import { setUserType } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router";
// import Navbar from "./components/home/Navbar";
const HeroSection = ({ showModal, setShowModal, setShowLoginModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleUserType = (userType) => {
    dispatch(setUserType(userType));
    // localStorage.setItem("userType", JSON.stringify(userType));
    // setShowLoginModal(false);
    navigate("/signup");
  };
  const handleClick = () => {
    setShowLoginModal(true);
  };

  return (
    <>
      {/* <Navbar showModal={showModal} setShowModal={setShowModal} /> */}
      <div className=" w-full bg-black-100  text-white-100  font-urbanist relative overflow-hidden">
        {/* ------------ container ----- */}
        <div className="xmd:w-[88%] w-[92%] mx-auto pt-8 pb-12 xs:py-12 xlg:pt-10 xlg:pb-18 flex flex-col gap-y-4  relative z-[200]  ">
          {/* ---- toppart ---- */}

          <div className="flex justify-between gap-x-2 sm:items-center">
            {/* ----- left part ----- */}

            <div className="w-full md::w-[65%] flex flex-col gap-y-3 xlg:gap-y-6  ">
              <div className="flex gap-x-2 xs:gap-x-6 ">
                <div className="flex flex-col gap-y-3 md:gap-y-4 w-[50%] xs:w-[45%]  md:w-full ">
                  {/* ----- heading --- */}

                  <div>
                    <h1 className="text-3xl xsm:text-4xl xs:text-5xl md:text-7xl xlg:text-[136px] font-bold bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent w-max">
                      Upfound
                    </h1>
                  </div>

                  {/* ----- subheading --- */}

                  <h2 className="flex flex-col xmd:flex-row xs:gap-y-1 text-[12px] xs:text-base xmd:text-2xl  font-semibold  w-max ">
                    <span>Match With Minds,</span>
                    <span> Move With Mission</span>
                  </h2>
                </div>

                {/* ----image for mobile --- */}

                <div className="block md:hidden w-[46%]  xs:w-[50%] h-max ">
                  <img src={heroImg} alt="hero-img" className="" />
                </div>
              </div>

              {/* ----- description --- */}

              <div className="flex flex-col gap-y-4 md:w-full w-[90%] xsm:w-[80%] ">
                <p className="text-base xsm:text-lg xs:text-3xl md:text-4xl xlg:text-[48px]  font-semibold xlg:leading-[56px]">
                  India's next-gen{" "}
                  <span className="bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent ">
                    AI platform
                  </span>{" "}
                  for startup builders to connect, hire and grow.
                </p>
              </div>

              <div className="hidden xmd:flex flex-col gap-y-7">
                <p className="text-sm xsm:text-base xs:text-lg md:text-[20px] xlg:text-2xl font-medium ">
                  Connecting India’s emerging founders, professionals & students
                  to build, join, or scale startups
                </p>

                {/* ----- btn grps ----- */}

                <div className="flex gap-x-1 xsm:gap-x-2 sm:gap-x-4 md:justify-start justify-center text-[12px] xsm:text-sm xs:text-base">
                  <button
                    // onClick={() => setShowModal(!showModal)}
                    className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300 h-max flex items-center sm:gap-x-1 py-2  md:py-[10px] md:px-3 px-2">
                    <span
                      onClick={() => handleUserType("RECRUITER")}
                      style={{ cursor: "pointer" }}>
                      Find a Team
                    </span>
                    <span className="text-lg md:text-xl xsm:flex hidden">
                      <MdArrowOutward />
                    </span>
                  </button>

                  <button
                    // onClick={() => setShowModal(!showModal)}
                    className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300  flex items-center sm:gap-x-1 py-2  md:py-[10px] md:px-3 px-2">
                    <span
                      onClick={() => handleUserType("JOBSEEKER")}
                      style={{ cursor: "pointer" }}>
                      Join a Team
                    </span>
                    <span className="text-lg md:text-xl xsm:flex hidden">
                      <MdArrowOutward />
                    </span>
                  </button>

                  {/* ----- join the community btn ---- */}
                  <button
                    // onClick={() => setShowModal(!showModal)}
                    className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300 flex items-center sm:gap-x-1  py-2  md:py-[10px] md:px-3 px-2">
                    <span onClick={handleClick} style={{ cursor: "pointer" }}>
                      Join the Community
                    </span>
                    <span className="text-lg md:text-xl xsm:flex hidden">
                      <MdArrowOutward />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className=" md:block hidden md:w-[45%] xs:w-[35%]  h-max ">
              <img src={heroImg} alt="hero-img" className="" />
            </div>
          </div>

          <div className="flex xmd:hidden flex-col gap-y-4">
            <p className="text-sm xsm:text-base xs:text-lg md:text-[20px] xlg:text-2xl font-medium ">
              Connecting India’s emerging founders, professionals & students to
              build, join, or scale startups
            </p>

            {/* ----- btn grps ----- */}

            <div className="flex gap-x-1 xsm:gap-x-2 sm:gap-x-4 md:justify-start justify-center text-[12px] xsm:text-sm xs:text-base">
              {/* ---- find a teams  btn ---- */}
              <button
                // onClick={() => setShowModal(!showModal)}
                className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300 h-max flex items-center sm:gap-x-1 py-2  md:py-[10px] md:px-3 px-2">
                <span
                  onClick={() => handleUserType("RECRUITER")}
                  style={{ cursor: "pointer" }}>
                  Find a Team
                </span>
                <span className="text-lg md:text-xl xsm:flex hidden">
                  <MdArrowOutward />
                </span>
              </button>
              <button
                onClick={() => setShowModal(!showModal)}
                className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300  flex items-center sm:gap-x-1 py-2  md:py-[10px] md:px-3 px-2">
                <span
                  onClick={() => handleUserType("JOBSEEKER")}
                  style={{ cursor: "pointer" }}>
                  {" "}
                  Join a Team
                </span>
                <span className="text-lg md:text-xl xsm:flex hidden">
                  {" "}
                  <MdArrowOutward />
                </span>
              </button>

              {/* ----- join the community btn ---- */}
              <button
                // onClick={() => setShowModal(!showModal)}
                className="cta-btn-home hover:scale-105 sm:hover:scale-110 transition-all duration-300 flex items-center sm:gap-x-1  py-2  md:py-[10px] md:px-3 px-2">
                <span>Join the Community</span>
                <span className="text-lg md:text-xl xsm:flex hidden">
                  {" "}
                  <MdArrowOutward />
                </span>
              </button>
            </div>
          </div>

          {/* ----- count down timer ------ */}

          <div className="flex flex-col justify-center items-center gap-y-12  mt-12">
            {/* <div className="w-full flex flex-col items-center gap-y-4 xmd:gap-y-8 ">
            <p className="flex gap-x-3 text-center text-xl xs:text-2xl xmd:text-[32px] font-semibold">
              <span className="bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent">
                Upfound
              </span>
              Drops in
            </p>

            <CountdownTimer isModal={false} />
          </div> */}

            {/* <div className="flex items-center justify-center">
            <button className="cta-btn-home text-sm sm:text-base py-2  md:py-[10px] md:px-3 px-2">
              Coming Soon!
            </button>
          </div> */}
          </div>
        </div>

        {/* ----- ellipses---- */}

        <div className="absolute top-[0px] xs:top-[20px] sm:top-[-40px] xmd:top-[-80px] right-[-5px] xs:right-[0px] sm:right-[-140px] xmd:right-[-120px] xlg:top-[60px]  xlg:right-[-50px] rotate-120 xmd:w-[400px] sm:w-[300px]  w-[140px] z-[100] opacity-70">
          <img
            src={ellipse2}
            alt="ellipse"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-[0px] xs:top-[20px] sm:top-[-20px] xlg:top-[100px] right-[10px] sm:right-[-20px] xlg:right-[80px] xmd:right-[0px] w-[180px] xs:w-[200px]  sm:w-[300px] xmd:w-[400px] z-[100] opacity-70 ">
          <img src={ellipse2} alt="ellipse" className="w-full object-cover" />
        </div>

        <div className=" absolute  top-[430px] xs:top-[580px] sm:top-[120px]  left-[-10px]  w-[234px] z-[100] opacity-70">
          <img src={ellipse3} alt="ellipse" className="w-full object-cover" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
