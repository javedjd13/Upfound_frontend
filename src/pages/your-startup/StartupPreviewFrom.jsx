import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router";
import Loader from "../../components/common/Loader";
import companyLogo from "../../assets/company-preview.png";
import LinkedInIcon from "../../assets/icons/linkedin.svg";
import FaIcon from "../../assets/icons/facebook.svg";
import XIcon from "../../assets/icons/x.svg";
import Instagram from '../../assets/icons/insta.svg';
import extraLink from '../../assets/icons/extra-link.svg';
import { toast } from "react-hot-toast";

const StartupPreviewForm = () => {
  const [companyData, setCompanyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const persistRoot = localStorage.getItem("persist:root");
  const parsedRoot = JSON.parse(persistRoot);
  const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

  const token = authData.token;
  useEffect(() => {
    const fetchCompany = async () => {
      console.log("companyData", companyData);
      try {
        const res = await axios.get(
          "http://localhost:5030/api/v1/recruiter/company",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
    
        setCompanyData(res.data.data);
        // toast.success("Company profile updated successfully");
        console.log("companyData-----------", companyData);
      } catch (err) {
        console.error("Error fetching company profile:", err);
        toast.error("Failed to fetch company profile");
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, []);

  const handleEdit = () => {
    navigate("/your-startup");
  };

  const renderField = (label, value, isTextarea = false) => (
    <div>
      <label className="block text-[14px] leading-[100%] tracking-[0.02em] mb-1 text-lightgray-text">
        {label}
      </label>

      {isTextarea ? (
        <textarea
          readOnly
          className="input-style min-h-[100px] resize-none text-gray-600"
          value={value || "N/A"}
        />
      ) : (
        <input
          className="input-style text-gray-600"
          readOnly
          value={value || "N/A"}
        />
      )}
    </div>
  );

  // const socialLinks = [
  //   {
  //     src: LinkedInIcon,
  //     alt: "LinkedIn",
  //     href: companyData?.socialLink?.[0] || "",
  //   },
  //   {
  //     src: XIcon,
  //     alt: "Twitter",
  //     href: companyData?.socialLink?.[1] || "",
  //   },
  //   {
  //     src: FaIcon,
  //     alt: "Facebook",
  //     href: "",
  //   },
  // ];

  if (loading) return <Loader />;
  //   if (!companyData) return <Navigate to="/your-startup" />;

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 md:p-10">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8 border-white-700">
        <div className="border-white-700 w-26 h-26 container-shadow rounded-[15px]">
          <img
            src={companyData.companyPic}
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="font-semibold text-[33px] leading-[100%] tracking-[0.02em] font-sf text-black-100 mb-2">
            {companyData.companyName}
          </h1>
          <p className="font-medium text-base leading-[100%] tracking-[0.02em] text-lightgray-100">
            {companyData.companyType}
          </p>

          <a
            href={`mailto:${companyData.workEmail}`}
            className="text-[14px] leading-6 font-normal underline font-urbanist text-blue-700"
          >
            {companyData.workEmail}
          </a>

          <div className="flex gap-4 mt-2">
            {companyData?.socialLink?.map((link, idx) => (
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
                      ? LinkedInIcon
                      : link.includes("x")
                      ? XIcon
                      : link.includes("facebook")
                      ? FaIcon
                      : link.includes("instagram")
                      ? Instagram
                      : extraLink
                  }
                  alt={link.name}
                  className="w-full h-full object-cover"
                />
              </a>
            ))}
            {/* {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  src={link.src}
                  alt={link.alt}
                  className="w-[1.875rem] h-[1.875rem] rounded-md object-contain"
                />
                {link.href}
              </a>
            ))} */}
          </div>
        </div>
      </div>

      {/* Company Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 rounded-[.625rem] border border-lightgray-200 p-6 font-semibold">
        <div>{renderField("Company Name", companyData.companyName)}</div>
        <div>{renderField("Location", companyData.location)}</div>
        <div>{renderField("Company Stage", companyData.companyStage)}</div>
        <div>{renderField("Company Size", companyData.companySize)}</div>

        <div>{renderField("Work Email", companyData.workEmail)}</div>
        <div>{renderField("Company Type", companyData.companyType)}</div>

        <div className="md:col-span-4">
          {renderField("Company Summary", companyData.companySummary, true)}
        </div>
        <div className="md:col-span-4">
          {renderField("Funding Details", companyData.fundingDetails, true)}
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => navigate("/dashboard/post-jobs")}
          className="px-4 py-2 cta-btn"
        >
          Save & Next to Hire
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
