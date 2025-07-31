import React, { useState } from "react";
import upfoundLogo from "../../assets/upfound-logo.svg";
import { CiSearch } from "react-icons/ci";
import messageIcon from "../../assets/icons/message.svg";
import notification from "../../assets/icons/notification.svg";
// import profileImage from "../../assets/user.png";
import profile from "../../assets/profile.png";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { useGetRecruiterProfileQuery } from "../../redux/apis/profileApi";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const Navbar = ({ setShowSignoutModal }) => {
  //Profile image will come from api
  //Also name of user

  const userType = useSelector((state) => state.auth.userType);

  const navigate = useNavigate();

  // const [profileImg, setProfileImg] = useState(profileImage);
  const [openDropdown, setOpenDropdown] = useState(false);

  const { data: recruiterProfile } = useGetRecruiterProfileQuery(undefined, {
    skip: userType !== "RECRUITER",
  });
  const { data: jobseekerProfile } = useGetJobseekerProfileQuery(undefined, {
    skip: userType !== "JOBSEEKER",
  });

  const profileData =
    userType === "RECRUITER" ? recruiterProfile?.data : jobseekerProfile?.data;

  //only for recruiter to check the flow, remove later when jobseekr api's working
  // const profileData = recruiterProfile?.data;

  const myRef = useRef(null);

  useOnClickOutside(myRef, () => setOpenDropdown(false));

  // if(profileData){
  //   console.log("Profile data in navbar : ", profileData);
  // }

  return (
    <div className="bg-black-100 text-white-100 fixed top-0 right-0 left-0 z-[1500] w-full">
      {/* -------- Desktop Navbar (hidden on mobile) -------- */}
      <nav className="hidden md:flex justify-between items-center smd:w-11/12 w-[94%] mx-auto py-2">
        {/* Left - Logo */}
        <Link to="/" className="w-[55px]">
          <img
            src={upfoundLogo}
            alt="upfound-logo"
            className="w-full object-cover"
          />
        </Link>

        {/* Search */}
        <div className="relative xlg:w-[580px] xmd:w-[400px] w-[350px] flex items-center">
          <span className="absolute left-[20px] top-1/2 -translate-y-1/2 transform text-lightgray-text text-lg">
            <CiSearch />
          </span>
          <input
            type="text"
            placeholder="Search jobs, discover your community, find companies"
            className="outline-none rounded-3xl text-[12px] text-lightgray-text bg-white-200 w-full py-3 pl-14 pr-4"
          />
        </div>

        {/* <div className="relative xlg:w-[580px] xmd:w-[400px] w-[350px] flex items-center">
          <span className="absolute text-lightgray-text text-lg left-[20px] top-[18px]">
            <CiSearch />
          </span>
          <input
            type="text"
            placeholder="Search jobs, discover your community, find companies"
            className="outline-none rounded-3xl text-[12px] text-lightgray-text bg-white-200 w-full py-3 pl-14 pr-4"
          />
        </div> */}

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
              className="w-8 h-8 rounded-full bg-white-100 cursor-pointer"
            />
            <span
              onClick={() => setOpenDropdown((prev) => !prev)}
              className="text-3xl text-white cursor-pointer"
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

      {/* -------- Mobile Navbar (only visible on small screens) -------- */}
      <div className="flex md:hidden flex-col gap-y-2 px-4 py-2">
        {/* Top Row: Logo + Title + Profile */}
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-x-2">
            <img src={upfoundLogo} alt="upfound-logo" className="w-8 h-8" />
            <span className="text-white-100 text-xl font-semibold">
              Community
            </span>
          </div>
          <img
            onClick={() =>
              userType === "RECRUITER"
                ? navigate("/dashboard/your-profile")
                : navigate("/profile")
            }
            src={profileData?.profilePicture || profile}
            className="w-9 h-9 rounded-full bg-white-100 cursor-pointer"
          />
        </div>

        {/* Bottom Row: Search + Icons */}
        <div className="flex justify-between items-center mt-2 gap-x-2">
          <div className="relative flex-1">
            <span className="absolute text-lightgray-text text-lg left-[14px] top-[10px]">
              <CiSearch />
            </span>
            <input
              type="text"
              placeholder="Search..."
              className="w-full py-2 pl-10 pr-4 rounded-full text-sm bg-white-200 text-black"
            />
          </div>

          <div className="flex items-center gap-x-3 ml-2">
            <img src={notification} alt="notification" className="w-5 h-5" />
            <img src={messageIcon} alt="message" className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>

    // <div className="bg-black-100 text-white-100 fixed top-0 right-0 left-0 z-[1500]">
    //   {/* -------- container ---------- */}
    //   {/* <nav className="smd:w-11/12 w-[94%] mx-auto flex justify-between py-2"> */}
    //   <nav className="w-full px-4 smd:w-11/12 smd:px-0 mx-auto flex justify-between items-center flex-wrap gap-y-3 py-2">

    //     {/* ----- logo ----- */}

    //     <Link to="/" className="w-[55px]">
    //       <img
    //         src={upfoundLogo}
    //         alt="upfound-logo"
    //         className="w-full object-cover"
    //       />
    //     </Link>

    //     {/* ------ Search bar ----- */}

    //     <div className="xlg:w-[580px] xmd:w-[400px] w-[350px] relative  flex items-center ">
    //       <span className="absolute text-lightgray-text text-lg left-[20px] top-[18px]">
    //         <CiSearch />
    //       </span>
    //       <input
    //         type="text"
    //         placeholder="Search jobs, discover your community, find companies"
    //         className="outline-none rounded-3xl  text-[12px] text-lightgray-text bg-white-200  w-full py-3 pl-14 pr-4 "
    //         //add search bar function
    //       />
    //     </div>

    //     {/* -------- icons ----- */}

    //     <div className="flex gap-x-5 items-center">
    //       <div>
    //         <img src={messageIcon} alt="message-icon" />
    //       </div>
    //       <div>
    //         <img src={notification} alt="notification-icon" />
    //       </div>
    //       {/* ------- profile ----- */}

    //       <div ref={myRef} className="relative flex text-base  ">
    //         <div className="flex items-center gap-x-3  px-3 py-2 rounded-md ">
    //           <img
    //             onClick={() =>
    //               userType === "RECRUITER"
    //                 ? navigate("/dashboard/your-profile")
    //                 : navigate("/profile")
    //             }
    //             src={
    //               profileData?.profilePicture
    //                 ? profileData?.profilePicture
    //                 : profile
    //             }
    //             // alt="profile"
    //             className="xmd:w-10 xmd:h-10 w-8 h-8 rounded-full cursor-pointer  bg-white-100 "
    //           />
    //           {profileData ? (
    //             <span>{profileData?.name || "Your Name"} </span>
    //           ) : (
    //             <span></span>
    //           )}
    //           <span
    //             onClick={() => setOpenDropdown((prev) => !prev)}
    //             className="text-3xl text-white cursor-pointer"
    //           >
    //             <RiArrowDropDownLine />
    //           </span>
    //         </div>

    //         <AnimatePresence>
    //           {openDropdown && (
    //             <motion.div
    //               initial={{ opacity: 0, y: -10 }}
    //               animate={{ opacity: 1, y: 0 }}
    //               exit={{ opacity: 0, y: -10 }}
    //               transition={{ duration: 0.25, ease: "easeInOut" }}
    //               className="absolute top-[60px] right-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg mmd:w-[180px] w-[180px] flex flex-col items-center py-2 text-lg text-black"
    //             >
    //               <Link
    //                 to={
    //                   userType === "JOBSEEKER"
    //                     ? "/profile"
    //                     : "/dashboard/your-profile"
    //                 }
    //                 className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full "
    //               >
    //                 My profile
    //               </Link>
    //               <span
    //                 onClick={() => setShowSignoutModal(true)}
    //                 className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full "
    //               >
    //                 Sign out
    //               </span>

    //               {/* <span onClick={() => setShowDeleteModal(true)} className="hover:bg-gray-100 hover:text-orange-200 transition-all duration-200 cursor-pointer px-4 py-1 w-full ">
    //                 Delete Account
    //               </span> */}
    //             </motion.div>
    //           )}
    //         </AnimatePresence>
    //       </div>
    //     </div>
    //   </nav>
    // </div>
  );
};

export default Navbar;

// Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex voluptates eos numquam magni quae aut aspernatur blanditiis illum fugit, rem odio itaque temporibus asperiores modi aliquam incidunt nemo sit ducimus. Est voluptate omnis maxime ipsum tempore distinctio quibusdam sapiente expedita perspiciatis ut! Consequatur, tempora perspiciatis, unde sit repellat hic, nemo facere eius fugit repellendus ad qui. Similique ducimus accusantium molestias aperiam obcaecati suscipit dicta nulla sed consectetur, maxime id unde reprehenderit labore quae voluptate ullam facilis ratione minima pariatur! Quas perferendis iusto itaque et dignissimos sed qui, dolores quaerat saepe ducimus repellat quam. Accusantium labore, quaerat soluta a quasi similique exercitationem voluptates placeat quas fuga quod, eveniet expedita facere assumenda non sint enim neque aut repellendus temporibus pariatur ratione! Placeat perspiciatis quam excepturi aut assumenda, unde dolorem odit aliquam voluptatum aperiam laudantium numquam in ipsam sapiente, corporis tenetur molestiae quod illum. Laborum fugiat ipsum nobis dolore in beatae delectus minima earum, iure quos eveniet quam odit quasi adipisci molestias aspernatur qui. Velit, veniam? Esse ad, sapiente impedit tempore nemo sit enim, corrupti, beatae quidem facilis consequatur voluptatibus ex fugit itaque soluta. Quis animi necessitatibus quibusdam distinctio tempore? Est culpa et quo eligendi dicta exercitationem quae dolorum illo, unde corrupti odio.
