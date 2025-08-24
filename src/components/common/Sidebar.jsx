import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { setSidebarOpen } from "../../redux/slices/handleSlice";
import {
  jobseekerSidebarData,
  recruiterSidebarData,
  adminSidebarData,
} from "../../data/sidebar-data";
import menu from "../../assets/icons/menu.svg";
import { RiArrowDropDownLine } from "react-icons/ri";

const Sidebar = () => {
  const userType = useSelector((state) => state.auth.userType);
  const location = useLocation();
  const path = location.pathname;

  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Refs for dropdowns
  const dropdownRefs = useRef({});

  const toggleDropDown = (title) => {
    setOpenDropdown((prev) => (prev === title ? null : title));
  };

  useEffect(() => {
    dispatch(setSidebarOpen(isOpen));
    if (!isOpen) setOpenDropdown(null);
  }, [isOpen]);

  useEffect(() => {
    if (openDropdown && dropdownRefs.current[openDropdown]) {
      const dropdownEl = dropdownRefs.current[openDropdown];
      const rect = dropdownEl.getBoundingClientRect();

      if (rect.bottom > window.innerHeight) {
        dropdownEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }
  }, [openDropdown]);

  const handleSidebarOpen = () => {
    if (isOpen) {
      setIsOpen(false);
      dispatch(setSidebarOpen(false));
    } else {
      setIsOpen(true);
      dispatch(setSidebarOpen(true));
    }
  };

  const sidebarData =
    userType === "JOBSEEKER"
      ? [...jobseekerSidebarData] // ✅ Jobseeker data
      : userType === "RECRUITER"
      ? [...recruiterSidebarData] // ✅ Recruiter data
      : [...adminSidebarData]; // ✅ Admin data

  if (userType === "JOBSEEKER") {
    const communityItem = sidebarData.find(
      (item) => item.title.toLowerCase() === "community"
    );

    if (communityItem) {
      communityItem.dropdown.push(
        { title: "Join Communities", path: "/community/join" },
        { title: "My Communities", path: "/community/mine" },
        { title: "Explore", path: "/community/explore" }
      );
    }
  }

  return (
    <div className="hidden md:flex fixed top-14 h-[calc(100vh-72px)] z-[1300] shadow-lg flex-col bg-white-100">
      <motion.div
        initial={{ width: 65 }}
        animate={{ width: isOpen ? 265 : 65 }}
        transition={{ duration: 0.5, type: "tween" }}
        className="h-full shadow-lg border-1 border-lightgray-icon   z-[1100] bg-white-100 text-lg relative"
      >
        {/* Sidebar content area with scroll */}
        <div className="flex flex-col gap-y-3 pt-20 px-2 w-full h-full overflow-y-auto">
          {sidebarData.map((item, idx) => {
            const IconComponent = item.icon;
            const isActiveGroup = item.valueMatch.some((match) => {
              if (match === "/") {
                return path === "/"; // only exact match for home
              }
              return path.startsWith(match);
            });

            return (
              <div key={idx} className="flex flex-col">
                <div
                  className={`flex justify-between py-1 px-2 w-full rounded-[7px] cursor-pointer transition-all duration-200 ${
                    isActiveGroup
                      ? "bg-hover-pink-100"
                      : "hover:bg-hover-pink-100"
                  }`}
                  onClick={() =>
                    item.dropdown.length !== 0 &&
                    isOpen &&
                    toggleDropDown(item.title.toLowerCase())
                  }
                >
                  <NavLink
                    to={item.path}
                    onClick={() => {
                      if (item.dropdown.length === 0) {
                        setIsOpen(true);
                        dispatch(setSidebarOpen(true));
                      }
                    }}
                    className={({ isActive }) =>
                      `flex gap-x-3 items-center py-2 px-1 rounded-[7px] w-full ${
                        isActive || isActiveGroup
                          ? "text-[#F25A29]"
                          : "text-[#000000]"
                      }`
                    }
                  >
                    <IconComponent className="text-[26px]" />
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: 0.2 } }}
                        exit={{ opacity: 0 }}
                        className="text-lg"
                      >
                        {item.title}
                      </motion.span>
                    )}
                  </NavLink>

                  {/* Dropdown arrow */}
                  {item.dropdown.length !== 0 && isOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className={`text-2xl flex items-center transition-transform ${
                        openDropdown === item.title.toLowerCase()
                          ? "rotate-180"
                          : "rotate-0"
                      }`}
                    >
                      <RiArrowDropDownLine />
                    </motion.span>
                  )}
                </div>

                {/* Dropdown links */}
                {/* Dropdown links */}
                <AnimatePresence mode="wait" initial={false}>
                  {item.dropdown.length !== 0 &&
                    isOpen &&
                    openDropdown === item.title.toLowerCase() && (
                      <motion.div
                        key={item.title}
                        ref={(el) =>
                          (dropdownRefs.current[item.title.toLowerCase()] = el)
                        }
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="pl-10 pr-2 flex flex-col gap-y-1 bg-white-100"
                      >
                        {item.dropdown.map((sub, idx) => (
                          <NavLink
                            key={idx}
                            to={sub.path}
                            className={({ isActive }) =>
                              `py-1 px-2 my-1 text-base rounded-[7px] cursor-pointer transition-all duration-200 ${
                                isActive
                                  ? "bg-hover-pink-100 text-[#F25A29] font-medium"
                                  : "text-[#000000] hover:bg-hover-pink-100"
                              }`
                            }
                          >
                            {sub.title}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Sidebar toggle button → now always visible */}
        <button
          onClick={handleSidebarOpen}
          className="absolute top-5 -right-5 z-[1200] rounded-full shadow-md border border-lightgray-100 p-2 w-10 h-10 flex justify-center items-center bg-white-100"
        >
          <img
            src={menu}
            alt="menu-icon"
            className={`${isOpen ? "rotate-180" : "rotate-0"}`}
          />
        </button>
      </motion.div>
    </div>
  );
};

export default Sidebar;
