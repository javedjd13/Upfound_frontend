// Updated JobseekerPost.jsx - Using the new Comment System
import React, { useState } from 'react';
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { CommentSection } from '../../components/organisms/CommentSection';
import { MobileCommentDrawer } from '../../components/organisms/MobileCommentDrawer';
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";
import profileLogo from "../../assets/profilelogoo.jpg";

const JobseekerPost = () => {
  const [showCommentSection, setShowCommentSection] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);

  const user = {
    name: "Vyshnav M",
    designation: "HR | Hiring Specialist | Tech",
    avatar: profileLogo,
    desc: "Thrilled to share our team's cutting-edge health tech project leveraging AI to improve patient outcomes! By analyzing large datasets, we're providing healthcare pros with valuable insights to inform their decision-making. Proud to be part of a community pushing the boundaries of what's possible in healthcare!",
    tags: ["#healthtech", "#AI", "#innovation"],
  };

  const handleCommentClick = () => {
    if (window.innerWidth < 640) {
      setShowMobileDrawer(true);
    } else {
      setShowCommentSection(true);
    }
  };

  return (
    <div className="w-full mx-auto bg-white border border-gray-200 shadow-md rounded-xl px-6 py-4">
      {/* Post Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <img
            src={user.avatar}
            alt="profile"
            className="md:w-[4.3125rem] md:h-[4.3125rem] max-sm:w-6 max-sm:h-6 rounded-full object-cover"
          />
          <div>
            <h2 className="md:text-[15px] text-[.75rem] font-bold leading-tight">
              {user.name}
            </h2>
            <p className="md:text-[13px] text-[9px] text-[#949494] leading-tight font-urbanist">
              {user.designation}
            </p>
            <p className="md:text-[12px] text-[9px] text-[#949494] mt-1">8hr ago</p>
          </div>
        </div>
        <BsThreeDotsVertical className="text-[#949494] mt-1 md:text-lg text-xs cursor-pointer" />
      </div>

      {/* Post Content */}
      <p className="md:mt-4 mt-2 md:text-[15px] text-[.625rem] font-urbanist text-[#949494] leading-relaxed">
        {user.desc}
        {user.tags.map((tag, i) => (
          <span key={i} className="text-[#3A3ADB] font-semibold ml-1">
            {tag}
          </span>
        ))}
      </p>

      <hr className="my-4 border-t border-gray-300" />

      {/* Post Actions */}
      <div className="flex justify-around text-sm text-[#111115] font-semibold">
        <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
          <FaRegHeart className="md:text-[1rem] text-[.5rem] text-[#111115] h-[.6875rem] w-[11px] md:w-6 md:h-6" />
          Like
        </button>
        <button
          onClick={handleCommentClick}
          className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
        >
          <img src={commentIcon} alt="comment" className="h-[11px] w-[11px] md:w-6 md:h-6" />
          Comment
        </button>
        <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
          <img src={shareIcon} alt="share" className="h-[11px] w-[11px] md:w-6 md:h-6" />
          Share
        </button>
      </div>

      {/* Desktop/Tablet Comment Section */}
      <div className="hidden sm:block">
        {showCommentSection && (
          <CommentSection 
            currentUser={user}
            variant="jobseeker"
            showInput={true}
          />
        )}
      </div>

      {/* Mobile Drawer */}
      {showMobileDrawer && (
        <MobileCommentDrawer
          onClose={() => setShowMobileDrawer(false)}
          currentUser={user}
          variant="jobseeker"
        />
      )}
    </div>
  );
};

export default JobseekerPost;



// Updated JobseekerPost.js - Using the new Comment System

// import React, { useState } from "react";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { FaRegHeart } from "react-icons/fa";
// import MobileCommentDrawer from "../../components/MobileCommentDrawer"; // Import drawer component

// import commentIcon from "../../assets/frameComment.svg";
// import shareIcon from "../../assets/share.svg";
// import profileLogo from "../../assets/profilelogoo.jpg";
// import { CommentSection } from "../../components/organisms/CommentSection";

// const JobseekerPost = () => {
//   const [showCommentSection, setShowCommentSection] = useState(false);
//   const [showMobileDrawer, setShowMobileDrawer] = useState(false);

//   const user = {
//     name: "Vyshnav M",
//     designation: "HR | Hiring Specialist | Tech",
//     avatar: profileLogo,
//     desc: "Thrilled to share our team's cutting-edge health tech project leveraging AI to improve patient outcomes! By analyzing large datasets, we're providing healthcare pros with valuable insights to inform their decision-making. Proud to be part of a community pushing the boundaries of what's possible in healthcare!",
//     tags: ["#healthtech", "#AI", "#innovation"],
//   };

//   const handleCommentClick = () => {
//     if (window.innerWidth < 640) {
//       setShowMobileDrawer(true);
//     } else {
//       setShowCommentSection(true);
//     }
//   };

//   return (
//     <div className="w-full mx-auto bg-white border border-gray-200 shadow-md rounded-xl px-6 py-4">
//       {/* Post Header */}
//       <div className="flex justify-between items-start">
//         <div className="flex gap-4">
//           <img
//             src={user.avatar}
//             alt="profile"
//             className="md:w-[4.3125rem] md:h-[4.3125rem] max-sm:w-6 max-sm:h-6 rounded-full object-cover"
//           />
//           <div>
//             <h2 className="md:text-[15px] text-[.75rem] font-bold leading-tight">
//               {user.name}
//             </h2>
//             <p className="md:text-[13px] text-[9px] text-[#949494] leading-tight font-urbanist">
//               {user.designation}
//             </p>
//             <p className="md:text-[12px] text-[9px] text-[#949494] mt-1">
//               8hr ago
//             </p>
//           </div>
//         </div>
//         <BsThreeDotsVertical className="text-[#949494] mt-1 md:text-lg text-xs cursor-pointer" />
//       </div>

//       {/* Post Content */}
//       <p className="md:mt-4 mt-2 md:text-[15px] text-[.625rem] font-urbanist text-[#949494] leading-relaxed">
//         {user.desc}
//         {user.tags.map((tag, i) => (
//           <span key={i} className="text-[#3A3ADB] font-semibold ml-1">
//             {tag}
//           </span>
//         ))}
//       </p>

//       <hr className="my-4 border-t border-gray-300" />

//       {/* Post Actions */}
//       <div className="flex justify-around text-sm text-[#111115] font-semibold">
//         <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
//           <FaRegHeart className="md:text-[1rem] text-[.5rem] text-[#111115] h-[.6875rem] w-[11px] md:w-6 md:h-6" />
//           Like
//         </button>
//         <button
//           onClick={handleCommentClick}
//           className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
//         >
//           <img
//             src={commentIcon}
//             alt="comment"
//             className="h-[11px] w-[11px] md:w-6 md:h-6"
//           />
//           Comment
//         </button>
//         <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
//           <img
//             src={shareIcon}
//             alt="share"
//             className="h-[11px] w-[11px] md:w-6 md:h-6"
//           />
//           Share
//         </button>
//       </div>

//       {/* Desktop/Tablet Comment Section */}
//       <div className="hidden sm:block">
//         {showCommentSection && (
//           <div className="mt-4">
//             <CommentSection currentUser={user} showInput={true} />
//           </div>
//         )}
//       </div>

//       {/* Mobile Drawer */}
//       {showMobileDrawer && (
//         <MobileCommentDrawer
//           onClose={() => setShowMobileDrawer(false)}
//           user={user}
//         />
//       )}
//     </div>
//   );
// };

// export default JobseekerPost;
