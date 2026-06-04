import bannerLogo from "../../assets/bannerLogo.jpg";
import { IoIosArrowDown } from "react-icons/io";
const Banner = () => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
      {/* Weekly Updates Card */}
      <div className="rounded-[1.25rem] px-6 py-5 banner-gradient-orange border-[0.5px] border-[#F2F0EF] text-[#F2F0EF] shadow-md">
        <h3 className="text-white font-urbanist font-semibold text-[28px] leading-[56px] tracking-[0px] mb-4">
          Weekly Updates
        </h3>

        <div className="space-y-4 text-sm font-urbanist font-medium">
          <div className="">
            <p className="mb-2 font-urbanist font-semibold text-[18px] leading-[56px] tracking-[0px] text-[#F2F0EF]">
              Top stories
            </p>

            <p className="text-[#F2F0EF] font-urbanist font-semibold text-[16px] tracking-[0px]">
              Food processing on a growth path
            </p>

            <p className="font-urbanist font-normal text-[14px] tracking-[0px] text-[#F2F0EF]">
              13hr ago, 1800 readers
            </p>
          </div>
          <div>
            <p className="font-urbanist font-semibold text-[16px] tracking-[0px] text-[#F2F0EF]">
              NRI bank deposits surge
            </p>
            <p className="font-urbanist font-normal text-[14px] tracking-[0px] text-[#F2F0EF]">
              1d ago, 800 readers
            </p>
          </div>
          <div>
            <p className="font-urbanist font-semibold text-[16px]  tracking-[0px] text-[#F2F0EF]">
              LEGO opens first store in India
            </p>

            <p className="font-urbanist font-normal text-[14px] tracking-[0px] text-[#F2F0EF]">
              3d ago, 2000 readers
            </p>
          </div>
        </div>
        <button className="mt-4 font-urbanist font-semibold text-[18px] leading-[56px] tracking-[0px] text-[#F2F0EF] hover:text-white transition">
          Show more <IoIosArrowDown className="ml-2 text-2xl" />
        </button>
      </div>

      {/* AI-Fit Score Card */}
      <div className="flex justify-center">
        <div className="rounded-[20px] px-6 py-6 banner-gradient-vine text-[#F2F0EF] shadow-md text-center flex flex-col items-center">
          <h3 className="text-center font-urbanist font-semibold text-xl leading-[25px] tracking-[0px] text-[#F2F0EF] mb-4">
            Get your AI-Fit score <br />
            <span className="text-xl font-urbanist font-semibold leading-[25px] tracking-[0px] text-[#F2F0EF]">
              For Startups
            </span>
          </h3>

          <img
            src={bannerLogo}
            alt="Avatar"
            className="w-30 h-30 rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
