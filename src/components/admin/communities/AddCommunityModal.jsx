import React from "react";
import { MdOutlineIosShare } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { IoIosClose } from "react-icons/io";

const AddCommunityModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-2">
      <div className="relative bg-white rounded-[3px] sm:rounded-[9px] border border-[#949392] shadow-lg w-[300px] sm:w-full max-w-[845px] h-auto sm:h-[560px] px-3 sm:px-6 pt-6 sm:pt-6 pb-6 sm:pb-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-1 right-1 sm:top-4 sm:right-4 text-gray-400 hover:text-black z-10"
        >
          <IoIosClose className="w-[16px] h-[16px] sm:w-6 sm:h-6" />
        </button>

        {/* Inputs Row */}
        <div className="flex  sm:flex-row justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          {/* Community Name Input */}
          <input
            type="text"
            placeholder="Community Name"
            className="flex-1 w-full h-[20px] sm:h-[56px] border border-[#949494] rounded-[3px] sm:rounded-[9px] bg-white px-3 sm:px-4 text-[7px] sm:text-[16px] placeholder:text-[#9C9C9C] font-urbanist font-medium"
          />

          {/* Logo Upload */}
          <div className="flex-1 w-full h-[20px] sm:h-[56px] border border-[#949494] rounded-[3px] sm:rounded-[9px] flex items-center justify-between px-3 sm:px-4 text-[7px] sm:text-[16px] font-urbanist font-medium text-[#9C9C9C] bg-white">
            <span>Community Logo</span>
            <div className="flex gap-2">
              <RiDeleteBinFill className="w-[9px] h-[9px] sm:w-[24px] sm:h-[24px] text-[#F25A29] cursor-pointer" />
              <MdOutlineIosShare className="w-[9px] h-[9px] sm:w-[24px] sm:h-[24px] text-[#F25A29] cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Description Textarea */}
        <div>
          <textarea
            rows={8}
            placeholder="Write a description..."
            defaultValue={`Connecting innovators, healthcare professionals, and tech\nenthusiasts to shape the future of healthcare through technology.`}
            className="w-full min-h-[100px] sm:min-h-[315px] border border-[#949392] text-[#949494] rounded-[3px] sm:rounded-[9px] px-3 sm:px-4 py-4 text-[7px] sm:text-[15px] font-urbanist font-medium resize-none"
          />
        </div>

        {/* Post Button */}
        <div className="flex justify-end mt-1 sm:mt-6">
          <button className="bg-[#F25A29] text-white h-[17px] sm:h-[43px] px-2 sm:px-6 rounded-[15px] sm:rounded-[20px] text-[7px] sm:text-[16px] font-semibold font-urbanist flex items-center justify-center">
            Post →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCommunityModal;
