import heartIcon from "../../assets/heart circul.svg";
import memberIcon from "../../assets/people-svgrepo-com 1.svg";
import dotIcon from "../../assets/Ellipse 2577.svg";
import plusIcon from "../../assets/plus iconsss.svg";
const CommunityBar = ({ selectedCommunityBanner }) => {
  return (
    <div className="bg-white md:py-4 py-2 rounded-lg border border-[#949392] shadow-[0px_1px_20px_0px_#0000001A] md:min-h-38">
      <div className="flex justify-between px-6 mb-4">
        <img
          src={heartIcon}
          alt="heartIcon"
          className="md:h-6 md:w-6 h-3.5 w-3.5"
        />
        <h2 className="text-center font-semibold md:text-[1.75rem] text-[.8125rem] leading-[100%] tracking-[0] text-[#202022] font-urbanist">
          {selectedCommunityBanner}
        </h2>

        <div></div>
      </div>
      <div className="flex items-center justify-center md:pt-10 pt-2 border-t border-[#787878] md:px-0 px-2">
        <div className="flex items-center md:gap-3 gap-1 text-[#949494] text-sm">
          <span className="flex items-center gap-1">
            <img
              src={memberIcon}
              alt="member icons"
              className="md:h-7 md:w-7 h-3.5 w-3.5"
            />
            <span className="font-semibold md:text-base text-[.625rem] leading-[100%] tracking-[0] text-[#949392] font-urbanist">
              Members - 100
            </span>
          </span>
          <span className="md:mx-2">|</span>
          <span className="flex items-center gap-1">
            <img
              src={dotIcon}
              alt="dot icon"
              className="md:h-2.5 md:w-2.5 h-1.5 w-1.5"
            />

            <span className="font-semibold md:text-base text-[.625rem] leading-[100%] tracking-[0] text-[#949392] font-urbanist">
              Active - 23
            </span>
          </span>
          <span className="md:mx-2">|</span>
          <span className="flex items-center gap-1">
            <img
              src={plusIcon}
              alt="plus icon"
              className="md:h-6 md:w-6 h-3 w-3"
            />
            <span className="font-semibold md:text-base text-[.625rem] leading-[100%] tracking-[0] text-[#949392] font-urbanist">
              Posts - 22
            </span>
          </span>
        </div>
        <button className="bg-[#F25A29] text-white md:px-4 px-2 py-1 rounded-full md:text-base text-xs font-semibold leading-[100%] tracking-[0]  border-[0.2px] border-[#949494] font-urbanist md:ml-4 ml-2">
          Join
        </button>
      </div>
    </div>
  );
};

export default CommunityBar;
