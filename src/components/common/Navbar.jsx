import React, { useState, useRef } from "react";
import upfoundLogo from "../../assets/upfound-logo.svg";
import { CiSearch } from "react-icons/ci";
import messageIcon from "../../assets/icons/message.svg";
import notification from "../../assets/icons/notification.svg";
import profile from "../../assets/profile.png";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useNavigate } from "react-router";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { useGetRecruiterProfileQuery, useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const Navbar = ({ setShowSignoutModal }) => {
  const userType = useSelector((state) => state.auth.userType);
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(false);

  const { data: recruiterProfile } = useGetRecruiterProfileQuery(undefined, {
    skip: userType !== "RECRUITER",
  });
  const { data: jobseekerProfile } = useGetJobseekerProfileQuery(undefined, {
    skip: userType !== "JOBSEEKER",
  });

  const profileData =
    userType === "RECRUITER" ? recruiterProfile?.data : jobseekerProfile?.data;

  const myRef = useRef(null);
  useOnClickOutside(myRef, () => setOpenDropdown(false));

  return (
    <div className="fixed top-0 right-0 left-0 z-[1500] w-full  md:bg-black-100 bg-white text-black md:text-white">
      {/* -------- Desktop Navbar (hidden on mobile) -------- */}
      <nav className="hidden md:flex justify-between items-center smd:w-11/12 w-[94%] mx-auto py-2">
        {/* Left - Logo */}
        <Link to="/" className="w-[55px]">
          <img src={upfoundLogo} alt="upfound-logo" className="w-full object-cover" />
        </Link>

        {/* Search */}
        <div className="relative xlg:w-[580px] xmd:w-[400px] w-[350px] flex items-center">
          <span className="absolute left-[20px] top-1/2 -translate-y-1/2 text-lightgray-text text-lg">
            <CiSearch />
          </span>
          <input
            type="text"
            placeholder="Search jobs, discover your community, find companies"
            className="outline-none rounded-3xl text-[12px] text-lightgray-text bg-white-200 w-full py-3 pl-14 pr-4"
          />
        </div>

        {/* Right Icons */}
        <div className="flex gap-x-5 items-center">
          <img src={messageIcon} alt="message-icon" />
          <img src={notification} alt="notification-icon" />
          <div ref={myRef} className="relative flex items-center gap-x-2">
            <img
              onClick={() =>
                userType === "RECRUITER"
                  ? navigate("/dashboard/your-profile")
                  : navigate("/profile")
              }
              src={profileData?.profilePicture || profile}
              className="w-8 h-8 rounded-full bg-white-100 object-cover border cursor-pointer"
              alt="profile"
            />
            <span
              onClick={() => setOpenDropdown((prev) => !prev)}
              className="text-3xl cursor-pointer"
            >
              <RiArrowDropDownLine />
            </span>

            {/* Dropdown */}
            <AnimatePresence>
              {openDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="absolute top-[60px] right-0 bg-white text-black rounded-md shadow-lg z-50 w-[180px] py-2"
                >
                  <Link
                    to={
                      userType === "JOBSEEKER"
                        ? "/profile"
                        : "/dashboard/your-profile"
                    }
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Profile
                  </Link>
                  <span
                    onClick={() => setShowSignoutModal(true)}
                    className="block px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Sign Out
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* -------- Mobile Navbar -------- */}
      <div className="flex md:hidden flex-col gap-y-2 px-4 py-2">
  {/* Top Row */}
  <div className="flex justify-between items-center w-full">
    <div className="flex items-center gap-x-2">
      <img src={upfoundLogo} alt="upfound-logo" className="w-8 h-8" />
      <span className="text-black text-xl font-semibold">Community</span>
    </div>
    <img
      onClick={() =>
        userType === "RECRUITER"
          ? navigate("/dashboard/your-profile")
          : navigate("/profile")
      }
      src={profileData?.profilePicture || profile}
      alt="profile"
      className="w-9 h-9 rounded-full object-cover border border-gray-300 cursor-pointer"
    />
  </div>

  {/* Bottom Row */}
  <div className="flex justify-between items-center mt-2 gap-x-2">
    <div className="relative flex-1">
      <span className="absolute text-gray-400 text-lg left-[14px] top-[10px]">
        <CiSearch />
      </span>
      <input
        type="text"
        placeholder="Search..."
        className="w-full py-2 pl-10 pr-4 rounded-full text-sm bg-white-200 text-[#949494]"
      />
    </div>

    <div className="flex items-center gap-x-3 ml-2">
      <img src={notification} alt="notification" className="w-5  h-5 filter invert-0" />
      <img src={messageIcon} alt="message" className="w-5 h-5 filter invert-0" />
    </div>
  </div>
</div>

    </div>
  );
};

export default Navbar;
