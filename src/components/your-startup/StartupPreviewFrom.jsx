import { useNavigate } from "react-router";
import companyLogo from "../../assets/company-preview.png";
import LinkedInIcon from "../../assets/icons/linkedin.svg";
import FaIcon from "../../assets/icons/facebook.svg";
import XIcon from "../../assets/icons/x.svg";

const StartupPreviewForm = ({ companyData, setPreviewForm }) => {


    if(!companyData) return null;
  const navigate = useNavigate();
//   const data = {
//     companyName: "ABC Company",
//     location: "Mumbai, India",
//     email: "abccompany@domain.in",
//     companyType: "B2B Sales",
//     stage: "Growth Stage",
//     size: "500 - 1000",
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim adconsectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim adconsectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad ut labore et dolore magna aliqua. Ut enim ad minim veniam...",
//     funding:
//       "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim adconsectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim adconsectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
//   };

  const handleEdit = () => {
    // navigate("/company-profile-form");
    setPreviewForm(null);
  };

  const handleNext = () => {
    navigate("/dashboard/your-profile");
  };

  const renderField = (label, value, isTextarea = false) => (
    <div>
      <label className="block text-[14px] leading-[100%] tracking-[0.02em] mb-1 text-lightgray-text">
        {label}
      </label>

      {isTextarea ? (
        <textarea
          className="input-style min-h-[100px] resize-none text-gray-600  "
          readOnly
          value={value}
        />
      ) : (
        <input className="input-style text-gray-600" readOnly value={value} />
      )}
    </div>
  );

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

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-md rounded-xl p-6 md:p-10 ">
      {/* Header */}

     
      <div className="flex items-start gap-4 mb-8 border-white-700">
        <div className="border-white-700 w-26 h-26 shadow-[0px_4px_10px_0px_#0000000D] rounded-[15px]">
          <img
            src={companyLogo}
            alt="Logo"
            className="w-full h-full  object-cover "
          />
        </div>
        <div>
          <h1 className="font-semibold text-[33px] leading-[100%] tracking-[0.02em] font-sf text-black-100 mb-2">
            Company Name
          </h1>
          <p className="font-medium text-base leading-[100%] tracking-[0.02em]  text-lightgray-100 ">
            B2B Tech Sales
          </p>

          <a
            href={`mailto:${companyData.email}`}
            className="text-[14px] leading-6 font-normal underline font-urbanist text-blue-700"
          >
            {companyData.email}
          </a>

          <div className="flex gap-4 mt-2">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={link.src}
                  alt={link.alt}
                  className="w-[1.875rem] h-[1.875rem] rounded-md object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Data Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 rounded-[.625rem] border border-lightgray-200  p-6 font-semibold ">
        {renderField("Company Name", companyData.companyName)}
        {renderField("Location", companyData.location)}
        {renderField("Verify Your Work Email", companyData.email)}
        {renderField("Company Type", companyData.companyType)}
        {renderField("Company Stage", companyData.stage)}
        {renderField("Company Size", companyData.size)}
        <div className="md:col-span-2">
          {renderField(
            "Describe your company in 200 words",
            companyData.description,
            true
          )}
        </div>
        <div className="md:col-span-2">
          {renderField(
            "Tell us about your funding details (optional)",
            companyData.funding,
            true
          )}
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-4">
        <button
          onClick={handleNext}
          type="button"
          className="cta-btn rounded px-6 py-2 text-sm"
        >
          Next
        </button>
        <button
          type="button"
          onClick={handleEdit}
          className="cta-btn px-6 py-2 text-sm"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default StartupPreviewForm;
