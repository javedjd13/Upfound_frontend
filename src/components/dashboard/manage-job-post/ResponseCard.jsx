import React from "react";
import candidate from "../../../assets/candidate.png";
import { GoDotFill } from "react-icons/go";
import { TbMessageFilled } from "react-icons/tb";
import { useNavigate } from "react-router";

const ResponseCard = ({
  responseData,
  onStatusChange,
  isCheckResponse = false,
}) => {
  const navigate = useNavigate();
  return (
    <div className="border border-lightgray-200 rounded-[10px] py-8 px-8 bg-white-100 flex flex-col gap-y-6">
      {/* --------- profile and basic details ----- */}

      <div className="flex justify-between gap-x-8">
        <div className="flex gap-x-4 items-center">
          {/* ----- profile img ---- */}

          <div className="w-[45px] h-[45px] rounded-full">
            <img
              src={candidate}
              alt="candidate"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* ----- basic details ---- */}

          <div className="flex flex-col capitalize">
            <h2 className="text-xl font-medium">{`${responseData.firstName} ${responseData.lastName}`}</h2>

            <div className="flex gap-x-4 items-center ">
              <p className="flex items-center gap-x-1 font-normal text-lightgray-text-3">
                <span>{responseData.gender}</span>
                <span className="text-[8px] ">
                  <GoDotFill />
                </span>
                <span>{responseData.status}</span>
                <span className="text-[8px] ">
                  <GoDotFill />
                </span>
                <span>{responseData.city}</span>
              </p>

              <span className="text-sm font-medium text-orange-200">
                Open to work
              </span>
            </div>
          </div>
        </div>

        {/* ---------- ai Fit Score ----- */}
        <p className="text-lg text-lightgray-text-2 font-medium">
          <span className="text-green-600 font-bold">70% </span>
          AI Fit Score
        </p>
      </div>

      {/* ----- all details ----- */}
      <div className="flex flex-col gap-y-3 text-sm font-semibold text-black-300">
        <div className="flex flex-col gap-y-2 ">
          <p> What are you looking for in this role</p>
          <p className="text-[12px] font-medium text-lightgray-text pl-4">
            {responseData.roleInterest}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Primary Interests:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium">
            {responseData.primaryInterest}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Skills:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium">
            {responseData.skills.map((skill, idx) => (
              <span key={idx}>
                {skill}
                {idx === responseData.skills.length - 1 ? "" : ", "}
              </span>
            ))}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Portfolio Link:</p>
          <a
            href="/"
            className="text-[11px] text-lightgray-text-2 font-medium underline"
          >
            {responseData.portfolioLink}
          </a>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Work Experience:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium">
            {responseData.experience}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Education:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium">
            {responseData.education}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Additional Certificates:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium">
            {responseData.primaryInterest}
          </p>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Resume:</p>
          <a
            href="/"
            className="text-[11px] text-lightgray-text-2 font-medium underline"
          >
            {responseData.resume}
          </a>
        </div>

        <div className="flex gap-x-2 items-center">
          <p>Contact Information:</p>
          <p className="text-[11px] text-lightgray-text-2 font-medium flex gap-x-2">
            <span>{responseData.phoneNumber}</span>
            <span>|</span>
            <span>{responseData.email}</span>
          </p>
        </div>
      </div>

      {/* ----- all btns and chat option ----- */}

      <div className="flex justify-end gap-x-6 items-center">
        <span
          onClick={() => navigate("/chat")}
          className="text-4xl text-black-100 cursor-pointer"
        >
          <TbMessageFilled />
        </span>

        {isCheckResponse ? (
          <div className="flex gap-x-6 items-center text-base font-semibold">
            <button
              onClick={() => onStatusChange(responseData.id, "shortlisted")}
              className={`border  text-center rounded-[6px] py-2 px-6  hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300
                ${
                  responseData.selectionStatus === "shortlisted"
                    ? "bg-orange-100 border-orange-100 text-white-100"
                    : "bg-white-100 border-black-100 text-black-100"
                }
                `}
            >
              {responseData.selectionStatus === "shortlisted"
                ? "Shortlisted"
                : "Shortlist"}
            </button>

            <button
              onClick={() => onStatusChange(responseData.id, "rejected")}
              className={`border  text-center rounded-[6px]  py-2 px-6  hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300
                ${
                  responseData.selectionStatus === "rejected"
                    ? "bg-orange-100 border-orange-100 text-white-100"
                    : "bg-white-100 border-black-100 text-black-100"
                }
                `}
            >
              {responseData.selectionStatus === "rejected"
                ? "Rejected"
                : "Reject"}
            </button>
          </div>
        ) : (
          <div className="flex gap-x-6 items-center text-base font-semibold">
            <button
              onClick={() => onStatusChange()}
              className={`border  text-center rounded-[6px] py-2 px-6  hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300
                
                `}
            >
              Approve
            </button>

            <button
              onClick={() => onStatusChange()}
              className={`border  text-center rounded-[6px]  py-2 px-6  hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300
              
                `}
            >
              Not Interested
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponseCard;
