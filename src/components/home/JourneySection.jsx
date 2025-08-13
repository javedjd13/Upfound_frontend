import React from 'react';
import { MdArrowOutward } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { BiTransfer } from "react-icons/bi";
import { FaUserPlus } from "react-icons/fa";

import ellipse1 from '../../assets/ellipse-1.svg';
import ellipse2 from '../../assets/ellipse-2.svg';



// --- REUSABLE COMPONENTS (Refactored for Responsiveness) ---

const JourneyCard = ({ iconComponent, title, description,step }) => {

    const IconComponent = iconComponent;
  // Made width responsive: full width on small screens, fixed on larger.
return (
  <div
    className={`relative bg-gradient-orange-100 rounded-xl px-6 xlg:px-4 xl:px-6 py-4 shadow-lg w-[280px] xsm:w-[340px] xs:w-[360px] xlg:w-[300px]   xl:w-[340px]  xxl::w-[360px] h-[220px] md:h-[240px] xl:h-[280px] flex flex-col justify-between 
    ${step === 3 ? "" : "mb-12 xs:mb-16 md:mb-24"}
  `}
  >
    <h1 className="text-4xl md:text-5xl xmd:text-6xl xl:text-[5rem] font-bold xmd:font-extrabold text-white opacity-20 select-none absolute -top-12 md:-top-16 xmd:-top-20 xl:-top-24 right-0 text-right xlg:left-1/2 xlg:-translate-x-1/2 xlg:text-center">
      {step}
    </h1>

    <div className="absolute rounded-full top-3 right-6 w-8 h-8 text-lg xxl:text-xl bg-white-100 text-gradient-orange-100 flex items-center justify-center">
      <MdArrowOutward />
    </div>
    <div className="pt-4 flex flex-col justify-between  h-full">
      <div className="flex flex-col gap-y-2 ">
        <IconComponent className="text-2xl xs:text-3xl xxl:text-4xl text-white-100" />
        <h3 className="text-xl xl:text-2xl xxl:text-3xl  font-semibold text-white">
          {title}
        </h3>
        <p className=" text-[12px] xmd:text-sm xxl:text-base leading-relaxed text-white">
          {description}
        </p>
      </div>

      <div className="flex justify-end">
        {Array(3)
          .fill()
          .map((_, i) => (
            <div
              key={i}
              className={`xxl:w-7 xxl:h-7 w-6 h-6 bg-white rounded-full opacity-50 ${
                i !== 0 ? "-ml-2" : ""
              }`}
            ></div>
          ))}
      </div>
    </div>
  </div>
);
};

const StepCircle = ({ number }) => (
  <div className="z-[200] hidden xlg:flex items-center justify-center w-12 h-12 text-lg font-bold text-white bg-black border-4 border-gradient-orange-100 rounded-full shadow-lg">
    {number}
  </div>
);

// --- DATA ---
const journeySteps = [
  {
    step: 1,
    icon: FaUserCircle,
    title: "Create Your Profile",
    description: "Tell us who you are and what you're looking for — whether it's a job, co-founder, or community.",
    // On large screens, this card is at the bottom-left
    position: "lg:top-[70%] lg:left-[16%]"
  },
  {
    step: 2,
    icon: BiTransfer,
    title: "Collaborate With People",
    description: "Join discussions, find like-minded individuals, build your network, and get discovered.",
    // On large screens, this card is in the center
    position: "lg:top-[45%] lg:left-[50%]"
  },
  {
    step: 3,
    icon: FaUserPlus,
    title: "Find or Join a Team",
    description: "Explore verified startups, team openings, or create your own startup dream team.",
    // On large screens, this card is at the top-right
    position: "lg:top-[20%] lg:left-[84%]",
    
  }
];

// --- MAIN SECTION (Fully Responsive) ---

const JourneySection = () => (
  // The main container sets the background and ensures a minimum height.
  // Padding is responsive.
  <div className="relative  flex justify-center  px-4 overflow-hidden bg-black py-8 sm:py-12 xmd:pt-16 xmd:pb-28 sm:px-8">
    <div className="xxl:w-[88%] w-[92%] mx-auto relative z-[200]">
      <div className=" relative left-0 text-left ">
        <h1 className="text-2xl xs:text-3xl sm:text-4xl xmd:text-5xl xl:text-6xl font-bold leading-tight text-white">
          Your Journey On <br />
          <span className="bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent">
            Upfound
          </span>
        </h1>
      </div>

      <div className="relative mt-16 xmd:mt-24 xlg:mt-0 xlg:h-[85vh] ">
        {/* --- CONNECTING LINES --- */}

        {/* MOBILE LINE: A single vertical dotted line, hidden on desktop. */}
        <div
          className={`absolute top-0 w-px h-[80%] -translate-x-1/2 border-[1.5px] xs:border-2 border-dashed  border-lightgray-icon   left-1/2 xlg:hidden`}
        />

        {/* DESKTOP LINES: A set of absolutely positioned divs, hidden on mobile. */}
        <div className="hidden xlg:block">
          {/* From Card 3 to Card 2 */}
          <div
            className="absolute z-[200] border-l-2 border-lightgray-icon border-dashed"
            style={{ top: "20%", left: "84%", height: "58%" }}
          />
          <div
            className="absolute z-[200] border-b-2 border-lightgray-icon border-dashed"
            style={{ top: "78%", left: "50%", width: "34%" }}
          />
          {/* From Card 2 to Card 1 */}
          <div
            className="absolute z-[200] border-l-2 border-lightgray-icon border-dashed"
            style={{ top: "46%", left: "50%", height: "57%" }}
          />
          <div
            className="absolute z-[200] border-b-2 border-lightgray-icon border-dashed"
            style={{ top: "103%", left: "16%", width: "34%" }}
          />
          <div
            className="absolute z-[200] border-l-2 border-lightgray-icon border-dashed "
            style={{ top: "76%", left: "16%", height: "150px" }}
          />
        </div>

        {/* --- CARDS --- */}
        {journeySteps.map((step) => (
          <div
            key={step.step}
            className={`w-full flex flex-col items-center justify-between gap-y-10 gap-x-6 my-8 xlg:my-0 xlg:absolute xlg:w-auto z-[210] ${step.position} xlg:-translate-x-1/2 xlg:-translate-y-1/2 `}
          >
            <JourneyCard
              step={step.step}
              iconComponent={step.icon}
              title={step.title}
              description={step.description}
            />
            <StepCircle number={step.step} />
          </div>
        ))}
      </div>
    </div>

    {/* ----- ellipses----- */}
    <div className="w-[250px] xs:w-[280px] md:w-[320px] xl:w-[400px] absolute z-[100] top-[-80px] md:top-[-100px] xlg:top-25 left-[50%] xs:left-[66%] md:left-[74%] xlg:left-[0%] rotate-270 xlg:rotate-180 opacity-40">
      <img src={ellipse1} alt="ellipses" />
    </div>

    <div className="w-[180px] xs:w-[240px] sm:w-[260px] xl:w-[400px] absolute z-[100] bottom-[180px] xs:bottom-[160px] sm:bottom-[200px] xmd:bottom-[260px] xlg:bottom-[-70px] right-[42%] xmd:right-[44%] xlg:right-[0%] rotate-90 xlg:rotate-90 opacity-40">
      <img src={ellipse1} alt="ellipses" />
    </div>

  </div>
);

export default JourneySection;