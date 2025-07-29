

import React from "react";
import bannerLogo from "../../assets/bannerLogo.jpg"
import { IoIosArrowDown } from "react-icons/io";
const Banner = () => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
      {/* Weekly Updates Card */}
      <div className="rounded-[20px] px-6 py-5 bg-gradient-to-br from-[#FF7D00] to-[#FF4D00] text-white shadow-md">
        <h3 className="text-white text-xl font-semibold mb-4">
          Weekly Updates
        </h3>
        <div className="space-y-4 text-sm font-urbanist font-medium">
          <div>
            <p>Top stories</p>
            <p className="text-white/70 text-xs">
              Food processing on a growth path
            </p>
            <p className="text-white/50 text-[11px]">13hr ago, 1800 readers</p>
          </div>
          <div>
            <p className="text-white/70 text-xs">NRI bank deposits surge</p>
            <p className="text-white/50 text-[11px]">1d ago, 800 readers</p>
          </div>
          <div>
            <p className="text-white/70 text-xs">
              LEGO opens first store in India
            </p>
            <p className="text-white/50 text-[11px]">3d ago, 2000 readers</p>
          </div>
        </div>
        <button className="text-lg mt-4 text-white/90 hover:text-white transition">
          Show more <IoIosArrowDown className="ml-2 text-2xl" />

        </button>
      </div>

      {/* AI-Fit Score Card */}
      <div className="rounded-[20px] px-6 py-6 bg-gradient-to-br from-[#40102F] to-[#220F33] text-white shadow-md text-center flex flex-col items-center">
        <h3 className="text-base font-semibold leading-6 mb-4">
          Get your AI-Fit score <br />
          <span className="text-sm font-normal">For Startups</span>
        </h3>
        <img
          src={bannerLogo}
          alt="Avatar"
          className="w-20 h-20 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

export default Banner;
