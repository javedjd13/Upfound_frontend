import CompanyLogo from "../../../assets/company-preview.png";
import FaIcon from "../../../assets/icons/facebook.svg";
import XIcon from "../../../assets/icons/x.svg";
import LinkedInIcon from "../../../assets/icons/linkedin.svg";
import { LuDot } from "react-icons/lu";
import { useNavigate } from "react-router";

const PreviewJob = ({ previewData, setPreviewData }) => {

    if(!previewData) return null;

    console.log(previewData)

    const navigate = useNavigate();

  const company = {
    companyName: "Miracle Pvt Ltd",
    industry: "B2B Tech Sales",
    companyEmail: "sublimelabsgraphicsllc.co.in",
    companyLogo: CompanyLogo,
  };

  const job = {
    title: "UX UI Designer",
    summary:
      "Remote · India (multiple cities) | 17 - 9 LPA + equity | Experience ~ 3 years | Full time",
    description: `
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    `,
  };

  const skills = [
    "Skill Options",
    "Skill Options",
    "Skill Options",
    "Skill Options",
  ];

  const socialLinks = [
    {
      src: LinkedInIcon,
      alt: "LinkedIn",
      href: "https://linkedin.com",
    },
    { src: XIcon, alt: "Twitter", href: "https://x.com" },
    {
      src: FaIcon,
      alt: "Facebook",
      href: "https://facebook.com",
    },
  ];

  const deleteHandle = () => {

    setPreviewData(null);
  }

  const publishHandle = () => {

    navigate("/dashboard/manage-posted-jobs");
       

  }

  return (
    <div className="w-full mx-auto p-6   bg-white-100 flex flex-col gap-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className=" w-26 h-26 rounded-[.9375rem] container-shadow border border-lightgray-200">
            <img
              src={company.companyLogo}
              alt="Company Logo"
              className="rounded-[.9375rem] w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-[33px] leading-[100%] tracking-[0.02em] font-semibold  text-black-100">
              {company.companyName}
            </h2>

            <p className="text-base text-gray-500 font-medium">
              {company.industry}
            </p>
            <a
              href={`mailto:${company.email}`}
              className="text-[14px] leading-6 tracking-[0em] font-normal font-urbanist underline decoration-solid decoration-[0px] decoration-skip-ink-auto text-blue-700"
            >
              {company.email}
            </a>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-3">
          {socialLinks.map((icon, index) => (
            <a
              key={index}
              href={icon.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={icon.src}
                alt={icon.alt}
                className="w-8 h-8 rounded-md cursor-pointer"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Job Summary */}
      <div className="border border-lightgray-200 p-6 space-y-4 rounded-[10px]">
        <div className="space-y-1">
          <h3 className="text-[16px] font-semibold leading-[100%] tracking-[0.02em]  text-lightgray-text">
            {previewData.role}
          </h3>

          <p className="text-[15px] leading-[22px] tracking-[0px] font-medium text-lightgray-text-3 flex gap-x-1 items-center capitalize">
            <span>{previewData.workMode}</span>
            <span><LuDot/></span>
            <span>{`${previewData.country} (${previewData.city})`}</span>
            <span>|</span>
            <span>{`${previewData.minSalary} - ${previewData.maxSalary} LPA + equity`}</span>
            <span>|</span>
            <span>{previewData.jobExperience}</span>
            <span>|</span>
            <span>{previewData.positionType}</span>
          </p>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-y-2">
          <h4 className="text-[15px] leading-[22px] tracking-[0px] font-semibold text-black-100 ">
            Job Description
          </h4>

          <div className="text-[14px] font-medium leading-[22px] tracking-[0.01em] text-lightgray-text pl-4 ">
            {previewData.jobDescription}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h4 className="text-[15px] leading-[22px] tracking-[0px] font-semibold text-black-100 mb-1 font-sf">
            Skills
          </h4>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-2 border border-orange-200 bg-orange-50 rounded-[5px] text-[12px] leading-[100%] tracking-[0.01em] align-middle font-sf text-darkgray-400 bg-lightgray-text-1"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 text-base">
          <button 
         onClick={()=> deleteHandle()}
          className="px-6 py-2 cta-btn leading-[24px] tracking-[-0.01em]">
            Delete
          </button>
          <button
          onClick={()=> publishHandle()}
          className="px-6 py-2 cta-btn leading-[24px] tracking-[-0.01em]">
            Publish
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewJob;
