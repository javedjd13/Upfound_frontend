import React from "react";
import { Link } from "react-router";
import linkedin from "../../assets/icons/linkedin.svg";
import x from "../../assets/icons/x.svg";
import facebook from "../../assets/icons/facebook.svg";

const WebsiteCard = ({ data }) => {
  return (
    <div className="border border-lightgray-100 rounded-[10px] py-8 px-4 flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-base font-semibold text-lightgray-text">
          Websites
        </h2>
        {data.websites && (
          <Link to={data.websites} className="text-blue-700">
            {data.websites}
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-y-2">
        <h2 className="text-base text-lightgray-text font-semibold">
          Connect with Us!
        </h2>
        <div className="flex items-center gap-x-4">
          <Link to={data.linkedin} className="w-[24px] h-[24px]">
            <img
              src={linkedin}
              alt="linkedin"
              className="w-full h-full object-cover"
            />
          </Link>

          <Link to={data.x} className="w-[24px] h-[24px]">
            <img src={x} alt="x" className="w-full h-full object-cover" />
          </Link>

          <Link to={data.facebook} className="w-[24px] h-[24px]">
            <img
              src={facebook}
              alt="facebook"
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;
