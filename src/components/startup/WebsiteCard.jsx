import React from "react";
import linkedin from "../../assets/icons/linkedin.svg";
import x from "../../assets/icons/x.svg";
import facebook from "../../assets/icons/facebook.svg";
import extraLink from "../../assets/icons/extra-link.svg";
import instagram from "../../assets/icons/insta.svg";

const WebsiteCard = ({
  websiteLink,
  socialLink ,
  isBorder = true,
  isPadding = true,
}) => {
  // console.log("data in website:", socialLink);

  const getSocialIcon = (link) => {
    if (link.includes("linkedin")) return { src: linkedin, alt: "LinkedIn" };
    if (link.includes("twitter") || link.includes("x.com"))
      return { src: x, alt: "Twitter/X" };
    if (link.includes("facebook")) return { src: facebook, alt: "Facebook" };
    if (link.includes("instagram")) return { src: instagram, alt: "Instagram" };
    return { src: extraLink, alt: "External Link" };
  };

  return (
    <div
      className={`border-lightgray-100 rounded-[10px] flex flex-col gap-y-3
        ${isBorder ? "border" : "border-none"}
        ${isPadding ? "px-4 py-8" : ""}
      `}
    >
      {/* Website */}
      <div className="flex flex-col gap-y-2">
        <h2 className="text-base font-semibold text-lightgray-text">
          Websites
        </h2>
        {websiteLink ? (
          <a
            href={websiteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {websiteLink}
          </a>
        ) : (
          <span className="text-lightgray-text">No website available</span>
        )}
      </div>

      {/* Social Links */}
      <div className="flex flex-col gap-y-2">
        <h2 className="text-base text-lightgray-text font-semibold">
          Connect with Us!
        </h2>
        <div className="flex items-center gap-x-2">
          {socialLink?.filter(Boolean).length > 0 ? (
            socialLink.filter(Boolean).map((link, idx) => {
              const { src, alt } = getSocialIcon(link);
              return (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[24px] h-[24px]"
                >
                  <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover"
                  />
                </a>
              );
            })
          ) : (
            <span className="text-lightgray-text">
              No social links available
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;
