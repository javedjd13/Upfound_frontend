import bannerLogo from "../../assets/bannerLogo.jpg";

const ProfileCommunityBanner = () => {
  return (
    <div className="w-full px-4">
      {/* Mobile: row | Tablet & Laptop: column */}
      <div className="flex flex-row lg:flex-col items-stretch gap-3 max-xs:mb-16.5">
        {/* Joined Communities Card */}
        <div className="flex-1 rounded-[1.25rem] px-4 py-4 bg-gradient-to-br from-[#F25A29] to-[#F25A29A3] shadow-md">
          <h3
            className="text-[#FFFFFF] 
    font-urbanist 
    font-semibold 
    md:text-[1.75rem] 
    text-[.875rem]
    leading-[100%] 
    tracking-[0%] 
    mb-2 md:leading-[3.5rem]"
          >
            Joined Communities
          </h3>

          <div
            className="
    text-white 
    font-urbanist 
    font-semibold 
    md:text-lg
    text-[.5rem] 
    leading-[100%]
    tracking-normal
    
    flex flex-row sm:flex-col
  "
          >
            <span>AI-Tech,</span>
            <span className="mt-0 md:mt-1">Edu-Tech,</span>
            <span className="mt-0 md:mt-1">Deep-Tech</span>
          </div>
        </div>

        {/* AI-Fit Score Card */}
        <div
          className="flex-1 rounded-[1.25rem] px-4 py-4 bg-gradient-to-br from-[#321A1D] to-[#984F58] shadow-md 
    flex flex-row md:flex-col justify-center items-center text-center gap-3"
        >
          <h3 className="font-urbanist font-semibold md:text-[1.25rem] text-[.625rem] md:leading-tight text-[#F2F0EF] mb-0 md:mb-2 leading-none">
            Get your AI-Fit score <br />
            <span className="md:text-[1.25rem] text-[.625rem] text-[#F2F0EF] font-urbanist font-semibold leading-none">
              For Startups
            </span>
          </h3>

          <img
            src={bannerLogo}
            alt="Avatar"
            className="md:w-29.5 md:h-29.5 h-10 w-10 rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileCommunityBanner;
