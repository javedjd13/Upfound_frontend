import React, { useState } from "react";
import upfoundLogo from "../../assets/upfound-logo.svg";
import { CiSearch } from "react-icons/ci";
import messageIcon from "../../assets/icons/message.svg";
import notification from "../../assets/icons/notification.svg";
import profileImage from "../../assets/profile.png";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";
import { useSelector } from "react-redux";

const Navbar = ({  setShowSignoutModal }) => {
  //Profile image will come from api
  //Also name of user

  const userType = useSelector((state) => state.auth.userType);

  const navigate = useNavigate();

  const [profileImg, setProfileImg] = useState(profileImage);
  const [openDropdown, setOpenDropdown] = useState(false);

  const myRef = useRef(null);

  useOnClickOutside(myRef, () => setOpenDropdown(false));

  return (
    <div className="bg-black-100 text-white-100 fixed top-0 right-0 left-0 z-[1500]">
      {/* -------- container ---------- */}
      <nav className="smd:w-11/12 w-[94%] mx-auto flex justify-between py-2">
        {/* ----- logo ----- */}

        <Link to="/" className="w-[55px]">
          <img
            src={upfoundLogo}
            alt="upfound-logo"
            className="w-full object-cover"
          />
        </Link>

        {/* ------ Search bar ----- */}

        <div className="xlg:w-[580px] xmd:w-[400px] w-[350px] relative  flex items-center ">
          <span className="absolute text-lightgray-text text-lg left-[20px] top-[18px]">
            <CiSearch />
          </span>
          <input
            type="text"
            placeholder="Search jobs, discover your community, find companies"
            className="outline-none rounded-3xl  text-[12px] text-lightgray-text bg-white-200  w-full py-3 pl-14 pr-4 "
            //add search bar function
          />
        </div>

        {/* -------- icons ----- */}

        <div className="flex gap-x-5 items-center">
          <div>
            <img src={messageIcon} alt="message-icon" />
          </div>
          <div>
            <img src={notification} alt="notification-icon" />
          </div>
          {/* ------- profile ----- */}

          {/* <div className="relative flex text-base">
            <div className="flex items-center gap-x-3 bg-red-400">
              <img
                onClick={() => navigate("/profile")}
                src={profileImg}
                alt="profile"
                className="xmd:w-10 xmd:h-10 w-8 h-8 rounded-full cursor-pointer "
              />

              <span>John Doe</span>

              <span
                onClick={() => setOpenDropdown(true)}
                className="text-2xl cursor-pointer"
              >
                <RiArrowDropDownLine />
              </span>
            </div>

            <AnimatePresence initial={false}>
              {openDropdown && (
                <motion.div
                  ref={myRef}
                  // key="dropdown"
                  // initial={{ height: 0, opacity: 0 }}
                  // animate={{ height: "auto", opacity: 1 }}
                  // // exit={{ height: 0 }}
                  // transition={{ duration: 0.25, ease: "easeInOut" }}
                  onClick={(event) => event.stopPropagation()}
                  className="mmd:w-[180px] w-[150px] bg-white-400 rounded-lg text-black absolute top-[50px] z-[1000] flex flex-col gap-y-2 items-center py-2 mmd:text-base text-sm border-2 "
                >
                  <motion.span
                    key="1"
                    // initial={{ opacity: 0 }}
                    // animate={{ opacity: 1 }}
                    // // exit={{ opacity: 0 }}
                    // transition={{ duration: 0.1, delay: 1 * 0.27 }}
                    className="hover:bg-white-100 hover:text-black-100 transition-all duration-300 cursor-pointer px-2 py-2 w-[80%] rounded-md text-center"
                  >
                    My Application
                  </motion.span>
                  <motion.span
                    key="2"
                    // initial={{ opacity: 0 }}
                    // animate={{ opacity: 1 }}
                    // // exit={{ opacity: 0 }}
                    // transition={{ duration: 0.1, delay: 2 * 0.27 }}
                    className="hover:bg-white-100 hover:text-black-100 transition-all duration-300 cursor-pointer px-2 py-2 w-[80%] rounded-md text-center"
                  >
                    Logout
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </div> */}
          <div ref={myRef} className="relative flex text-base ">
            <div className="flex items-center gap-x-3  px-3 py-2 rounded-md">
              <img
                onClick={() => navigate("/profile")}
                src={profileImg}
                alt="profile"
                className="xmd:w-10 xmd:h-10 w-8 h-8 rounded-full cursor-pointer"
              />
              <span className="text-white">John Doe</span>
              <span
                onClick={() => setOpenDropdown((prev) => !prev)}
                className="text-3xl text-white cursor-pointer"
              >
                <RiArrowDropDownLine />
              </span>
            </div>

            <AnimatePresence>
              {openDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute top-[60px] right-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg mmd:w-[180px] w-[180px] flex flex-col items-center py-2 text-lg text-black"
                >
                  <Link
                    to={
                      userType === "JOBSEEKER"
                        ? "/profile"
                        : "/dashboard/your-profile"
                    }
                    className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full "
                  >
                    My profile
                  </Link>
                  <span
                    onClick={() => setShowSignoutModal(true)}
                    className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full "
                  >
                    Sign out
                  </span>

                  {/* <span onClick={() => setShowDeleteModal(true)} className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full ">
                    Delete Account
                  </span> */}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
