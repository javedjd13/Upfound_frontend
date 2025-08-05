import React, { useState } from "react";
import { NavLink } from "react-router";
import { FaUsers, FaPen, FaImages } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import communities from "../../../data/admin-data/communities.json";
import companyLogo from "../../../assets/company-logo.jpg";
import AddCommunityModal from "./AddCommunityModal";

const CommunityList = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="max-w-[997px] w-full mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center  gap-3">
        <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[100%] font-urbanist">
          Communities
        </h1>
        <div className="flex items-center gap-2 sm:gap-3 mt-4 sm:mt-6">
          {/* Search Input */}
          <div className="relative w-[100px] sm:w-[290px] h-[21px] sm:h-[50px]">
            <CiSearch className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-[#9C9C9C] text-[10px] sm:text-xl pointer-events-none" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-full pl-5 sm:pl-11 pr-2 sm:pr-4 text-[6px] sm:text-[16px] leading-[1.2] sm:leading-normal text-[#9C9C9C] bg-white border border-[#EDEDED] rounded-[6px] sm:rounded-[16px] focus:outline-none overflow-hidden"
            />
          </div>

          {/* Button */}
          <button
            className="bg-[#F25A29] text-white h-[21px] sm:h-[50px] text-[6px] sm:text-[16px] leading-[100%] font-urbanist font-semibold px-3 sm:px-5 rounded-[16px]"
            onClick={() => setShowModal(true)}
          >
            + Add New Community
          </button>
        </div>
      </div>

      {/* Community Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {communities.map((community) => (
          <div
            key={community.id}
            className="w-full h-[120px] sm:h-[290px] bg-gradient-to-br from-[#F25A29] to-[#f25a29a3] rounded-[6px] sm:rounded-[16px] text-white p-3 sm:p-6 flex flex-col justify-between shadow-md text-[8px] sm:text-base font-semibold font-urbanist"
          >
            {/* Top Section */}
            <div>
              <div className="flex items-center gap-2 sm:gap-4 mb-1 sm:mb-4">
                <img
                  src={companyLogo}
                  alt={community.name}
                  className="w-[24px] h-[24px] sm:w-[72px] sm:h-[72px] rounded-full object-cover"
                />
                <NavLink to="company-profile">
                  <h2 className="text-[17px] sm:text-[32px] font-semibold leading-none">
                    {community.name}
                  </h2>
                </NavLink>
              </div>

              <div className="space-y-1 sm:space-y-3 font-medium">
                <p className="flex items-center gap-1 sm:gap-2">
                  Number of members{" "}
                  <FaUsers className="text-[10px] sm:text-base" /> -{" "}
                  {community.members}
                </p>
                <p className="flex items-center gap-1 sm:gap-2">
                  Number of active members - {community.activeMembers}
                </p>
                <p className="flex items-center gap-1 sm:gap-2">
                  Total Posts <FaImages className="text-[10px] sm:text-base" />{" "}
                  - {community.totalPosts}
                </p>
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="flex gap-1 sm:gap-2 mt-1 sm:mt-6 ml-auto w-fit">
              <button className="bg-white text-[#F25A29] text-[7px] sm:text-xs px-2 sm:px-4 py-1 rounded-md font-medium flex items-center gap-1">
                Edit <FaPen className="text-[#F25A29]" />
              </button>
              <button className="bg-white text-[#F25A29] text-[7px] sm:text-xs px-2 sm:px-4 py-1 rounded-md font-medium flex items-center gap-1">
                Delete <RiDeleteBinFill className="text-[#F25A29]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && <AddCommunityModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default CommunityList;
