import React,{useState} from "react";
import { NavLink } from "react-router";
import { FaUsers, FaPen, FaImages, FaTrash } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import communities from "../../data/admin-data/communities.json";
import companyLogo from "../../assets/company-logo.jpg";
import AddCommunityModal from "./AddCommunityModal";
const CommunityList = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="max-w-[997px] mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h1 className="text-[32px] font-semibold leading-[100%] font-urbanist">
          Communities
        </h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="relative w-[290px] h-[50px]">
            <CiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#9C9C9C] text-xl" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-full pl-11 pr-4 text-[16px] text-[#9C9C9C] bg-white border-[1px] border-[#EDEDED] rounded-[16px] focus:outline-none"
            />
          </div>
          <button className="bg-[#F25A29] text-white h-[50px] text-[16px] leading-[100%] font-urbanist font-semibold px-5 py-[14px] rounded-[16px]"
          onClick={() => setShowModal(true)}
>
            + Add New Community
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {communities.map((community) => (
          <div
            key={community.id}
            className="w-full max-w-[480px] h-[290px] bg-gradient-to-br from-[#F25A29] to-[#f25a29a3] rounded-[16px] text-white p-6 flex flex-col justify-between shadow-md"
          >
            {/* Top Content */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={companyLogo}
                  alt={community.name}
                  className="w-[72px] h-[72px] rounded-full  object-cover"
                />
                <NavLink
                to={"company-profile"}>

                <h2 className="text-[32px] font-semibold font-urbanist leading-none">
                  {community.name}
                </h2>
                </NavLink>
              </div>
              <div className="space-y-3 text-base font-medium">
                <p className="flex items-center gap-2">
                  Number of members <FaUsers /> - {community.members}
                </p>
                <p className="flex items-center gap-2">
                  Number of active members - {community.activeMembers}
                </p>
                <p className="flex items-center gap-2">
                  Total Posts <FaImages /> - {community.totalPosts}
                </p>
              </div>
            </div>

            {/* Bottom Right Buttons */}
            <div className="flex justify-end gap-2 mt-6">
              <button className="bg-white text-[#F25A29] text-xs px-4 py-1 rounded-md font-medium">
                Edit name <FaPen className="text-[#F25A29] pl-1" />
              </button>
              <button className="bg-white text-[#F25A29] text-xs px-4 py-1 rounded-md font-medium flex items-center gap-1">
                Delete <RiDeleteBinFill className="text-[#F25A29]" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && <AddCommunityModal onClose={() => setShowModal(false)} />}

    </div>
  );
};

export default CommunityList;
