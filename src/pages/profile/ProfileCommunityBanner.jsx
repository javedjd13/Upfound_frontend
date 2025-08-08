import bannerLogo from "../../assets/bannerLogo.jpg";
import { IoIosArrowDown } from "react-icons/io";
const ProfileCommunityBanner = () => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-78 mx-auto">
      {/* Weekly Updates Card */}
        <div className="rounded-[1.25rem] px-6 py-5 bg-gradient-to-br from-[#F25A29] to-[#F97C4C] shadow-md">
      <h3 className="text-white font-urbanist font-semibold text-[28px] mb-4">
        Joined Communities
      </h3>

      <ul className="space-y-2 text-white font-urbanist font-medium text-[18px]">
        <li>AI-Tech</li>
        <li>Edu-Tech</li>
        <li>Deep-Tech</li>
      </ul>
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

export default ProfileCommunityBanner;
