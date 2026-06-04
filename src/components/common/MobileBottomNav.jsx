// import React, { useState } from "react";
// import { NavLink, useLocation, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { Dialog } from "@headlessui/react";

// import { adminSidebarData } from "../../data/sidebar-data";

// const MobileBottomNav = () => {
//   const userType = useSelector((state) => state.auth.userType);
//   const location = useLocation();
//   const navigate = useNavigate();

//   const sidebarData = adminSidebarData;

//   const [openDropdown, setOpenDropdown] = useState(null); // holds dropdown index or null

//   const handleDropdownClick = (item, idx) => {
//     if (item.dropdown.length === 0) {
//       navigate(item.path);
//     } else {
//       setOpenDropdown(idx);
//     }
//   };

//   return (
//     <>
//       <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow md:hidden flex justify-between px-2 py-2">
//         {sidebarData.slice(0, 5).map((item, idx) => {
//           const isActive = item.valueMatch?.some((path) =>
//             location.pathname.startsWith(path)
//           );
//           const IconComponent = item.icon;

//           return (
//             <button
//               key={idx}
//               onClick={() => handleDropdownClick(item, idx)}
//               className="flex flex-col items-center flex-1 text-center"
//             >
//               <div
//                 className={`w-6 h-6 mb-[2px] ${
//                   isActive ? "text-[#F25A29]" : "text-[#737373]"
//                 }`}
//               >
//                 <IconComponent className="w-full h-full" />
//               </div>
//               <span
//                 className={`font-urbanist text-[10px] leading-[100%] font-semibold tracking-[-0.015em] ${
//                   isActive ? "text-[#F25A29]" : "text-[#737373]"
//                 }`}
//               >
//                 {item.title}
//               </span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Dropdown Modal */}
//       {openDropdown !== null && (
//         <Dialog
//           open={true}
//           onClose={() => setOpenDropdown(null)}
//           className="relative z-50 md:hidden"
//         >
//           <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

//           <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-lg p-4">
//             <div className="flex justify-between items-center mb-2">
//               <h2 className="text-sm font-semibold">
//                 {sidebarData[openDropdown].title}
//               </h2>
//               <button
//                 onClick={() => setOpenDropdown(null)}
//                 className="text-gray-600 text-sm"
//               >
//                 Close
//               </button>
//             </div>
//             <div className="flex flex-col space-y-3">
//               {sidebarData[openDropdown].dropdown.map((subItem, i) => (
//                 <button
//                   key={i}
//                   onClick={() => {
//                     navigate(subItem.path);
//                     setOpenDropdown(null);
//                   }}
//                   className="text-left text-sm text-gray-700 px-2 py-1 hover:bg-gray-100 rounded"
//                 >
//                   {subItem.title}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </Dialog>
//       )}
//     </>
//   );
// };

// export default MobileBottomNav;

import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Dialog } from "@headlessui/react";

import {
  jobseekerSidebarData,
  recruiterSidebarData,
  adminSidebarData,
} from "../../data/sidebar-data";

const MobileBottomNav = () => {
  const userType = useSelector((state) => state.auth.userType);
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ SidebarData userType ke hisaab se choose kiya
  let sidebarData =
    userType === "JOBSEEKER"
      ? [...jobseekerSidebarData]
      : userType === "RECRUITER"
      ? recruiterSidebarData
      : adminSidebarData;

  if (userType === "JOBSEEKER") {
    const communityItem = sidebarData.find(
      (item) => item.title.toLowerCase() === "community"
    );
  }

  const [openDropdown, setOpenDropdown] = useState(null);

  const handleDropdownClick = (item, idx) => {
    if (item.dropdown.length === 0) {
      navigate(item.path);
    } else {
      setOpenDropdown(idx);
    }
  };

  return (
    <>
      {/* ✅ Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow md:hidden flex justify-between px-2 py-2">
        {sidebarData.slice(0, 5).map((item, idx) => {
          const isActive = item.valueMatch?.some((path) =>
            location.pathname.startsWith(path)
          );
          const IconComponent = item.icon;

          return (
            <button
              key={idx}
              onClick={() => handleDropdownClick(item, idx)}
              className="flex flex-col items-center flex-1 text-center"
            >
              <div
                className={`w-6 h-6 mb-[2px] ${
                  isActive ? "text-[#F25A29]" : "text-[#737373]"
                }`}
              >
                <IconComponent className="w-full h-full" />
              </div>
              <span
                className={`font-urbanist text-[10px] leading-[100%] font-semibold tracking-[-0.015em] ${
                  isActive ? "text-[#F25A29]" : "text-[#737373]"
                }`}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* ✅ Dropdown Modal */}
      {openDropdown !== null && (
        <Dialog
          open={true}
          onClose={() => setOpenDropdown(null)}
          className="relative z-50 md:hidden"
        >
          <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-sm font-semibold">
                {sidebarData[openDropdown].title}
              </h2>
              <button
                onClick={() => setOpenDropdown(null)}
                className="text-gray-600 text-sm"
              >
                Close
              </button>
            </div>
            <div className="flex flex-col space-y-3">
              {openDropdown !== null &&
                sidebarData[openDropdown]?.dropdown
                  ?.filter(
                    (subItem, index, self) =>
                      index === self.findIndex((t) => t.path === subItem.path)
                  )
                  .map((subItem, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        navigate(subItem.path);
                        setOpenDropdown(null);
                      }}
                      className="text-left text-sm text-gray-700 px-2 py-1 hover:bg-gray-100 rounded"
                    >
                      {subItem.title}
                    </button>
                  ))}
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
};

export default MobileBottomNav;
