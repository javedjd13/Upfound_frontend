import React from "react";
import { Link } from "react-router";
import linkedin from "../../assets/icons/linkedin.svg";
import x from "../../assets/icons/x.svg";
import facebook from "../../assets/icons/facebook.svg";
import extraLink from "../../assets/icons/extra-link.svg";
import instagram from "../../assets/icons/insta.svg";

const WebsiteCard = ({
  websiteLink,
  socialLink,
  isBorder = true,
  isPadding = true,
}) => {
  // console.log("data in website:", data);

  return (
    <div
      className={` border-lightgray-100 rounded-[10px] flex flex-col gap-y-3
        ${isBorder ? "border" : "border-none"}
        ${isPadding ? "px-4 py-8" : ""}
        `}
    >
      <div className="flex flex-col gap-y-2">
        <h2 className="text-base font-semibold text-lightgray-text">
          Websites
        </h2>
        {websiteLink && (
          <a
            href={websiteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {websiteLink}
          </a>
        )}
      </div>

      <div className="flex flex-col gap-y-2">
        <h2 className="text-base text-lightgray-text font-semibold">
          Connect with Us!
        </h2>
        <div className="flex items-center gap-x-2">
          {socialLink?.length > 0 ? (
            socialLink?.map((link, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-[24px] h-[24px]"
              >
                <img
                  src={
                    link.includes("linkedin")
                      ? linkedin
                      : link.includes("x")
                      ? x
                      : link.includes("facebook")
                      ? facebook
                      : link.includes("instagram")
                      ? instagram
                      : extraLink
                  }
                  alt={link.name}
                  className="w-full h-full object-cover"
                />
              </a>
            ))
          ) : (
            <span className="text-lightgray-text">
              No social links available
            </span>
          )}

          {/* <Link to={data.linkedin} className="w-[24px] h-[24px]">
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
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;
