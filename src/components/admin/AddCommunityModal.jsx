import React from "react";
import { MdOutlineIosShare } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { IoIosClose } from "react-icons/io";

const AddCommunityModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div
        className="relative bg-white rounded-[9px] border border-[#949392] shadow-[ -60px_100px_100px_0px_rgba(0,0,0,0.5)] px-6 pt-6 pb-8"
        style={{ width: "845px", height: "560px" }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          <IoIosClose size={24} />
        </button>

        {/* Inputs Row */}
        <div className="flex justify-between gap-4 mb-6 pr-[40px] pl-[10px]">
          {/* Company Name */}
          <input
            type="text"
            placeholder="Community Name"
            className="w-[276px] h-[56px] border border-[#949494] rounded-[9px] bg-white px-4 text-[16px] placeholder:text-[#9C9C9C]"
          />

          {/* Logo Section */}
          <div className="w-[302px] h-[56px] border border-[#949494] rounded-[9px] flex items-center justify-between px-4 text-[16px] bg-white">
            <span className="text-[#9C9C9C]">Community Logo</span>
            <div className="flex gap-2">
              <RiDeleteBinFill className="h-[24px] w-[24px] text-[#F25A29] cursor-pointer" />
              <MdOutlineIosShare className="h-[24px] w-[24px] text-[#F25A29] cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Textarea */}
        <div className="px-[10px]">
          <textarea
            rows={10}
            placeholder="Write a description..."
            defaultValue={`Connecting innovators, healthcare professionals, and tech\nenthusiasts to shape the future of healthcare through technology.`}
            className="w-[735px] h-[315px] border border-[#949392] text-[#949494] rounded-[9px] px-4 py-6 text-[15px] resize-none"
          />
        </div>

        {/* Post Button */}
        <div className="flex justify-end mt-6 pr-[10px]">
          <button className="bg-[#F25A29] text-white w-[103px] h-[43px] rounded-[20px] text-[16px] font-semibold font-urbanist flex items-center justify-center">
            Post →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCommunityModal;
