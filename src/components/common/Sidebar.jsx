// import React from "react";
// import { jobseekerSidebarData , recruiterSidebarData } from "../../data/sidebar-data";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import menu from "../../assets/icons/menu.svg";
// import { RiArrowDropDownLine } from "react-icons/ri";
// // import { Link } from "react-router";
// import { useNavigate } from "react-router";
// import { useSelector, useDispatch } from "react-redux";
// import { setSidebarOpen } from "../../redux/slices/handleSlice";
// import { useLocation } from "react-router";
// // import { HiBuildingOffice2 } from "react-icons/hi2";

// // import Home from '../assets/icons/home.svg';
// // import Community from "../assets/icons/community.svg";
// // import Company from "../assets/icons/company.svg";
// // import Jobs from "../assets/icons/jobs.svg";
// // import Notification from "../assets/icons/notification-black.svg";
// // import Message from "../assets/icons/message-black.svg";

// const Sidebar = () => {
//   // const {sidebarOpen} = useSelector((state)=> state.handle)

//   const userType = useSelector((state) => state.auth.userType);
//   const location = useLocation();
//   let path  = location.pathname;

//   // if(path.includes("/jobs") || path.includes("/startups")) {
//   //   path = "/jobs/popular"
//   // }

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [isOpen, setIsOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleDropDown = (title) => {
//     console.log("In toggle : ", title);
//     setOpenDropdown((prev) => (prev === title ? null : title));
//   };

//   // const jobPages =
//   //   location.pathname.includes("/jobs") ||
//   //   location.pathname.includes("/startup");

//   // Reset dropdown when sidebar closes
//   useEffect(() => {
//     if (!isOpen) {
//       setOpenDropdown(null);
//       dispatch(setSidebarOpen(false));
//     } else if (isOpen) {
//       dispatch(setSidebarOpen(true));
//     }
//   }, [isOpen]);

//   const handleSidebarOpen = () => {
//     if (isOpen) {
//       setIsOpen(false);
//       dispatch(setSidebarOpen(false));
//     } else {
//       setIsOpen(true);
//       dispatch(setSidebarOpen(true));
//     }
//   };

//   const sidebarData = userType === "JOBSEEKER" ? jobseekerSidebarData : recruiterSidebarData

//   return (
//     <div className="fixed top-18 h-[calc(100vh-72px)] z-[1300]  shadow-lg flex flex-col  bg-white-100 ">
//       {/* -------- sidebar overflow for menu ------ */}
//       {/* <motion.div
//         initial={{ x: -200 }}
//         animate={{ x: isOpen ? 0 : -200 }} // sidebar width is 240px
//         transition={{ duration: 0.3, type: "tween" }}
//         className=" h-full  w-[265px]  shadow-lg flex flex-col b  bg-transparent fixed top-20 z-[1200] "
//       >
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="relative -right-60 top-5 z-[1200] bg-white-200 rounded-full shadow-md border border-lightgray-100 p-2 w-10 h-10 flex justify-center items-center shadow-lightgray-100"
//         >
//           <img
//             src={menu}
//             alt="menu-icon"
//             className={`${isOpen ? " rotate-180" : "rotate-0"}`}
//           />
//         </button>
//       </motion.div> */}
//       {/* <div></div> */}

//       {/* ---------- sidebar ------ */}
//       <motion.div
//         initial={{ width: 65 }}
//         animate={{ width: isOpen ? 265 : 65 }}
//         transition={{ duration: 0.5, type: "tween" }}
//         className={`h-full  w-[240px]  shadow-lg border-1 border-lightgray-icon fixed top-18 z-[1100]  bg-white-100 text-lg

//           `}
//       >
//         <div className="flex flex-col gap-y-3 pt-20  px-2  relative bg-white-100 w-full h-full">

//           {sidebarData.map((item, idx) => {
//             const IconComponent = item.icon;
//             return (
//               <div key={idx} className="flex flex-col">
//                 <div
//                   onClick={() =>
//                     item.dropdown.length !== 0 &&
//                     isOpen &&
//                     toggleDropDown(item.title.toLowerCase())
//                   }
//                   className="flex justify-between py-1 px-2 w-full rounded-[7px] bg-white-100 hover:bg-hover-pink-100 transition-all duration-200 cursor-pointer h-[52px]"
//                 >
//                   <div className="flex gap-x-3  items-center rounded-[7px]  ">
//                     <div
//                       className=" py-2 px-1"
//                       onClick={() => {
//                         navigate(item.path);
//                         setIsOpen(true);
//                         dispatch(setSidebarOpen(true));
//                       }}
//                     >
//                       <IconComponent
//                         className={`
//                       text-[26px]
//                       ${
//                         item.valueMatch.some((match) => {
//                           if (match === "/") {
//                             return path === "/";
//                           }
//                           return path.startsWith(match);
//                         })
//                           ? "text-black-100"
//                           : "text-lightgray-icon"
//                       }
//                         `}
//                       />
//                     </div>
//                     <AnimatePresence initial={false}>
//                       {isOpen && (
//                         <motion.a
//                           href={item.path}
//                           initial={{ opacity: 0 }}
//                           animate={{
//                             opacity: 1,
//                             transition: { delay: 0.29 },
//                           }}
//                           exit={{ opacity: 0 }}
//                           // transition={{ delay: 0.1 }}
//                           transition={{ duration: 0.05 }}
//                           className="text-lg"
//                         >
//                           {item.title}
//                         </motion.a>
//                       )}
//                     </AnimatePresence>

//                     {/* <span>{item.title}</span> */}
//                   </div>

//                   {item.dropdown.length !== 0 && isOpen && (
//                     <motion.span
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       transition={{ delay: 0.3 }}
//                       className={`text-2xl flex items-center ${
//                         openDropdown === item.title.toLowerCase()
//                           ? "rotate-180"
//                           : "rotate-0"
//                       }`}
//                     >
//                       {" "}
//                       <RiArrowDropDownLine />
//                     </motion.span>
//                   )}
//                 </div>

//                 {/* Dropdown */}
//                 <AnimatePresence mode="wait" initial={false}>
//                   {item.dropdown.length !== 0 &&
//                     isOpen &&
//                     openDropdown === item.title.toLowerCase() && (
//                       <motion.div
//                         key={item.title}
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.3, ease: "easeInOut" }}
//                         className="pl-10 pr-2  text-sm  flex flex-col gap-y-1 bg-white-100 "
//                       >
//                         {item.dropdown?.map((sub, idx) => (
//                           <motion.a
//                             href={sub.path}
//                             key={idx}
//                             initial={{ opacity: 0 }}
//                             animate={{
//                               opacity: 1,
//                               transition: { delay: idx * 0.1 },
//                             }}
//                             exit={{ opacity: 0 }}
//                             transition={{ duration: 0.1 }}
//                             className="py-1 px-2  my-1 text-base rounded-[7px] bg-white-100  cursor-pointer hover:underline"
//                             // onClick={() => console.log(`Clicked ${sub.path}`)}
//                           >
//                             {sub.title}
//                           </motion.a>
//                         ))}
//                       </motion.div>
//                     )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}

//           {/* -----handle btn ----- */}

//           <button
//             onClick={handleSidebarOpen}
//             className="absolute -right-5 top-5 z-[1200]  rounded-full shadow-md border border-lightgray-100 p-2 w-10 h-10 flex justify-center items-center shadow-lightgray-100 bg-white-100"
//           >
//             <img
//               src={menu}
//               alt="menu-icon"
//               className={`${isOpen ? " rotate-180" : "rotate-0"}`}
//             />
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Sidebar;

import React from "react";
import {
  jobseekerSidebarData,
  recruiterSidebarData,
} from "../../data/sidebar-data";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import menu from "../../assets/icons/menu.svg";
import { RiArrowDropDownLine } from "react-icons/ri";
// import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { setSidebarOpen } from "../../redux/slices/handleSlice";
import { useLocation } from "react-router";
// import { HiBuildingOffice2 } from "react-icons/hi2";

// import Home from '../assets/icons/home.svg';
// import Community from "../assets/icons/community.svg";
// import Company from "../assets/icons/company.svg";
// import Jobs from "../assets/icons/jobs.svg";
// import Notification from "../assets/icons/notification-black.svg";
// import Message from "../assets/icons/message-black.svg";

const Sidebar = () => {
  // const {sidebarOpen} = useSelector((state)=> state.handle)

  const userType = useSelector((state) => state.auth.userType);
  const location = useLocation();
  let path = location.pathname;

  if (path.includes("/jobs") || path.includes("/startups")) {
    path = "/jobs/popular";
  }

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropDown = (title) => {
    console.log("In toggle : ", title);
    setOpenDropdown((prev) => (prev === title ? null : title));
  };

  const jobPages =
    location.pathname.includes("/jobs") ||
    location.pathname.includes("/startup");

  // Reset dropdown when sidebar closes
  useEffect(() => {
    if (!isOpen) {
      setOpenDropdown(null);
      dispatch(setSidebarOpen(false));
    } else if (isOpen) {
      dispatch(setSidebarOpen(true));
    }
  }, [isOpen]);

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
    userType === "JOBSEEKER" ? jobseekerSidebarData : recruiterSidebarData;

  return (
    <div className="fixed top-18 h-[calc(100vh-72px)] z-[1300]  shadow-lg flex flex-col  bg-white-100 ">
      {/* -------- sidebar overflow for menu ------ */}
      {/* <motion.div
        initial={{ x: -200 }}
        animate={{ x: isOpen ? 0 : -200 }} // sidebar width is 240px
        transition={{ duration: 0.3, type: "tween" }}
        className=" h-full  w-[265px]  shadow-lg flex flex-col b  bg-transparent fixed top-20 z-[1200] "
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative -right-60 top-5 z-[1200] bg-white-200 rounded-full shadow-md border border-lightgray-100 p-2 w-10 h-10 flex justify-center items-center shadow-lightgray-100"
        >
          <img
            src={menu}
            alt="menu-icon"
            className={`${isOpen ? " rotate-180" : "rotate-0"}`}
          />
        </button>
      </motion.div> */}
      {/* <div></div> */}

      {/* ---------- sidebar ------ */}
      <motion.div
        initial={{ width: 65 }}
        animate={{ width: isOpen ? 206 : 65 }}
        transition={{ duration: 0.5, type: "tween" }}
        className={`h-full  w-[240px]  shadow-lg border-1 border-lightgray-icon fixed top-18 z-[1100]  bg-white-100 text-lg 
          
          `}
      >
        <div className="flex flex-col gap-y-3 pt-20  px-2  relative bg-white-100 w-full h-full">
          {sidebarData.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div key={idx} className="flex flex-col">
                <div
                  onClick={() =>
                    item.dropdown.length !== 0 &&
                    isOpen &&
                    toggleDropDown(item.title.toLowerCase())
                  }
                  className="flex justify-between py-1 px-2 w-full rounded-[7px] bg-white-100 hover:bg-hover-pink-100 transition-all duration-200 cursor-pointer h-[52px]"
                >
                  <div className="flex gap-x-3  items-center rounded-[7px]  ">
                    <div
                      className=" py-2 px-1"
                      onClick={() => {
                        navigate(item.path);
                        setIsOpen(true);
                        dispatch(setSidebarOpen(true));
                      }}
                    >
                      <IconComponent
                        className={`
                      text-[26px]
                      ${
                        item.valueMatch.includes(path)
                          ? "text-black-100"
                          : "text-lightgray-icon"
                      }
                        `}
                      />
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.a
                          href={item.path}
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: 1,
                            transition: { delay: 0.29 },
                          }}
                          exit={{ opacity: 0 }}
                          // transition={{ delay: 0.1 }}
                          transition={{ duration: 0.05 }}
                          className="text-lg"
                        >
                          {item.title}
                        </motion.a>
                      )}
                    </AnimatePresence>

                    {/* <span>{item.title}</span> */}
                  </div>

                  {item.dropdown.length !== 0 && isOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className={`text-2xl flex items-center ${
                        openDropdown === item.title.toLowerCase()
                          ? "rotate-180"
                          : "rotate-0"
                      }`}
                    >
                      {" "}
                      <RiArrowDropDownLine />
                    </motion.span>
                  )}
                </div>

                {/* Dropdown */}
                <AnimatePresence mode="wait" initial={false}>
                  {item.dropdown.length !== 0 &&
                    isOpen &&
                    openDropdown === item.title.toLowerCase() && (
                      <motion.div
                        key={item.title}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="pl-10 pr-2  text-sm  flex flex-col gap-y-1 bg-white-100 "
                      >
                        {item.dropdown?.map((sub, idx) => (
                          <motion.a
                            href={sub.path}
                            key={idx}
                            initial={{ opacity: 0 }}
                            animate={{
                              opacity: 1,
                              transition: { delay: idx * 0.1 },
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.1 }}
                            className="py-1 px-2  my-1 text-base rounded-[7px] bg-white-100  cursor-pointer hover:underline"
                            // onClick={() => console.log(`Clicked ${sub.path}`)}
                          >
                            {sub.title}
                          </motion.a>
                        ))}
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* -----handle btn ----- */}
          <button
            onClick={handleSidebarOpen}
            className="absolute -right-5 top-5 z-[1200]  rounded-full shadow-md border border-lightgray-100 p-2 w-10 h-10 flex justify-center items-center shadow-lightgray-100 bg-white-100"
          >
            <img
              src={menu}
              alt="menu-icon"
              className={`${isOpen ? " rotate-180" : "rotate-0"}`}
            />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Sidebar;
