import React from "react";
import { RiUserCommunityLine } from "react-icons/ri";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { PiMedal } from "react-icons/pi";
import { RiRobot2Line } from "react-icons/ri";
import { CiBookmark } from "react-icons/ci";
import { LiaNetworkWiredSolid } from "react-icons/lia";
import { CgSearch } from "react-icons/cg";
import ellipse from "../../assets/ellipse-1.svg";

const WhyUpfound = () => {
  const jobSeekersData = [
    {
      id: 1,
      icon: RiUserCommunityLine,
      text: "Community access to connect with startup founders & mentors",
    },
    {
      id: 2,
      icon: MdOutlineVerifiedUser,
      text: "Verified startup jobs to join high-growth teams",
    },
    {
      id: 3,
      icon: PiMedal,
      text: "Become a co-founder or core team member",
    },
    {
      id: 4,
      icon: RiRobot2Line,
      text: "AI-generated Profile Score to boost your visibility and chances",
    },
    {
      id: 5,
      icon: CiBookmark,
      text: "Smart job recommendations using interest & skill matching",
    },
    {
      id: 6,
      icon: LiaNetworkWiredSolid,
      text: "AI matchmaking to connect with relevant startups faster",
    },
  ];

  const recruitersData = [
    {
      id: 1,
      icon: RiUserCommunityLine,
      text: "Community access to connect with talent & co-founders",
    },
    {
      id: 2,
      icon: MdOutlineVerifiedUser,
      text: "Verified profiles with startup-fit candidates",
    },
    {
      id: 3,
      icon: PiMedal,
      text: "Founder profile badge to show credibility",
    },
    {
      id: 4,
      icon: RiRobot2Line,
      text: "AI-powered hiring engine to match with ideal candidates",
    },
    {
      id: 5,
      icon: CgSearch,
      text: "Showcase your startup to top job seekers",
    },
    {
      id: 6,
      icon: LiaNetworkWiredSolid,
      text: "Smart suggestions to fill roles faster",
    },
  ];

  return (
    <div className="bg-white-100 text-black-100 pt-8 pb-12  xlg:pt-12 xlg:pb-18  relative">
      {/* ------ container ------ */}

      <div className="xmd:w-[88%] w-[92%] mx-auto flex flex-col gap-y-4 xs:gap-y-6 xmd:gap-y-8  xlg:gap-y-10 relative z-[200]">
        <h1
          className=" text-[32px] xs:text-4xl xmd:text-5xl
         xlg:text-[64px] font-bold"
        >
          Why{" "}
          <span className="bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent">
            Upfound?
          </span>
        </h1>

        {/* ----- For Professionals and jobSeekers ----- */}

        <div className="flex flex-col gap-y-6 xmd:gap-y-10 ">
          <h2 className="text-2xl xs:text-3xl xmd:text-4xl xlg:text-5xl font-bold">
            For{" "}
            <span className="text-gradient-orange-100">
              {" "}
              Professionals & Job Seekers
            </span>
          </h2>

          {/* ----- cards ---- */}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 xs:gap-3 md:gap-4 xmd:gap-6 relative ">
            {jobSeekersData.map((data) => {
              const IconComponent = data.icon;
              return (
                <div
                  key={data.id}
                  className="py-6 px-4 xs:px-6 md:px-8 flex flex-col gap-y-3 gray-shadow-card rounded-[20px] bg-white-100 relative z-[200]"
                >
                  <span className="text-2xl xs:text-3xl text-gradient-orange-100">
                    <IconComponent />
                  </span>

                  <p className="text-sm xs:text-base xmd:text-lg xlg:text-xl font-semibold text-lightgray-text2">
                    {data.text}
                  </p>
                </div>
              );
            })}

            <div className="flex sm:hidden absolute z-[100] w-[240px] xsm:w-[300px] right-[-20px] xs:right-[-40px]">
              <img src={ellipse} alt="ellipse" />
            </div>

            <div className="flex sm:hidden absolute z-[100] w-[240px]  xsm:w-[300px] left-[-20px] xs:left-[-40px] top-50 xsm:top-30 rotate-180">
              <img src={ellipse} alt="ellipse" />
            </div>
          </div>
        </div>

        {/* ------ For Founders or recruiters ------- */}

        <div className="flex flex-col gap-y-6 xmd:gap-y-10 mt-6">
          <h2 className="text-2xl xs:text-3xl xmd:text-4xl xlg:text-5xl font-bold">
            For{" "}
            <span className="text-gradient-orange-100">
              Founders/Recruiters
            </span>
          </h2>

          {/* ----- cards ---- */}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 xs:gap-3 md:gap-4 xmd:gap-6 relative">
            {recruitersData.map((data) => {
              const IconComponent = data.icon;
              return (
                <div
                  key={data.id}
                  className="py-6 px-4 xs:px-6 md:px-8 flex flex-col gap-y-3 gray-shadow-card rounded-[20px] bg-white-100 relative z-[200]"
                >
                  <span className="text-2xl xs:text-3xl text-gradient-orange-100">
                    <IconComponent />
                  </span>

                  <p className="text-sm xs:text-base xmd:text-lg xlg:text-xl font-semibold text-lightgray-text2">
                    {data.text}
                  </p>
                </div>
              );
            })}

            <div className="flex sm:hidden absolute z-[100] w-[240px] xsm:w-[300px] right-[-20px] xs:right-[-40px]">
              <img src={ellipse} alt="ellipse" />
            </div>

            <div className="flex sm:hidden absolute z-[100] w-[240px]  xsm:w-[300px] left-[-20px] xs:left-[-40px] top-50 xsm:top-30 rotate-180">
              <img src={ellipse} alt="ellipse" />
            </div>
          </div>
        </div>
      </div>

      {/* ------ ellipse for desktop ---------- */}

      <div className=" hidden sm:flex absolute top-70 right-0 z-[100]">
        <img src={ellipse} alt="ellipse" />
      </div>
    </div>
  );
};

export default WhyUpfound;
