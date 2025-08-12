// import { BsThreeDotsVertical } from "react-icons/bs";
// import { FaRegHeart } from "react-icons/fa";
// import commentIcon from "../../assets/frameComment.svg";
// import shareIcon from "../../assets/share.svg";
// import profileLogo from "../../assets/profilelogoo.jpg"; // use your actual profile image
// import { useState } from "react";

// const JobseekerPost = () => {
//   const [comments, setComments] = useState([]);
//   const [showCommentBox, setShowCommentBox] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [replies, setReplies] = useState({});
//   const [replyText, setReplyText] = useState({});
//   const [activeReplyBox, setActiveReplyBox] = useState(null);

//   const user = {
//     name: "Vyshnav M",
//     designation: "HR | Hiring Specialist | Tech",
//     avatar: profileLogo,
//     desc: "Thrilled to share our team's cutting-edge health tech project leveraging AI to improve patient outcomes! By analyzing large datasets, we're providing healthcare pros with valuable insights to inform their decision-making. Proud to be part of a community pushing the boundaries of what's possible in healthcare!",
//     tags: ["#healthtech", "#AI", "#innovation"],
//   };
//   //  replies
//   const handleReplyPost = (index) => {
//     if (!replyText[index]?.trim()) return;

//     const updatedReplies = { ...replies };
//     if (!updatedReplies[index]) {
//       updatedReplies[index] = [];
//     }
//     updatedReplies[index].push(replyText[index]);
//     setReplies(updatedReplies);
//     setReplyText({ ...replyText, [index]: "" });
//     setActiveReplyBox(null);
//   };

//   return (
//     <div className="w-full mx-auto bg-white border border-gray-200 shadow-md rounded-xl px-6 py-4">
//       {/* Header */}
//       <div className="flex justify-between items-start">
//         <div className="flex gap-4">
//           <img
//             src={user.avatar}
//             alt="profile"
//             className="md:w-[4.3125rem] md-h-[4.3125rem]  max-sm:w-6 max-sm:h-6 rounded-full object-cover"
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
//         <BsThreeDotsVertical className="text-[#949494] mt-1 text-lg cursor-pointer" />
//       </div>

//       {/* Post Text */}
//       <p className="md:mt-4 mt-2 md:text-[15px] text-[.625rem] font-urbanist text-[#949494] leading-relaxed">
//         {user.desc}{" "}
//         {user.tags.map((tag, i) => (
//           <span key={i} className="text-[#3A3ADB] font-semibold ml-1">
//             {tag}
//           </span>
//         ))}
//       </p>

//       {/* Divider */}
//       <hr className="my-4 border-t border-gray-300" />

//       {/* Footer buttons */}
//       <div className="flex justify-around text-sm text-[#111115] font-semibold">
//         <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
//           <FaRegHeart className="text-[16px] text-[#111115] h-[11px] w-[11px]  md:w-6 md:h-6" />
//           Like
//         </button>
//         <button
//           onClick={() => setShowCommentBox(true)}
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
//             className="h-[11px] w-[11px]  md:w-6 md:h-6"
//           />
//           Share
//         </button>
//       </div>

//       {/* Comment input box */}
//       {showCommentBox && (
//         <div className="mt-4 flex items-start gap-3 w-full">
//           <img
//             src={user.avatar}
//             alt="user"
//             className="md:w-10 md:h-10 w-6 h-6 rounded-full object-cover"
//           />
//           <div className="flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-4 py-2 flex items-center">
//             <input
//               type="text"
//               value={commentText}
//               onChange={(e) => setCommentText(e.target.value)}
//               placeholder="Drop your comment"
//               className="flex-1 bg-transparent outline-none text-sm"
//             />
//             <button
//               onClick={() => {
//                 if (commentText.trim()) {
//                   setComments([...comments, commentText]);
//                   setCommentText("");
//                 }
//               }}
//               className="text-white bg-[#F25A29] md:text-sm text-[8px] font-semibold px-3 py-1.5 rounded-full ml-2"
//             >
//               Post
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Comments Display */}
//       {comments.length > 0 && (
//         <div className="mt-4 space-y-3">
//           {comments.map((comment, index) => (
//             <div
//               key={index}
//               className="flex items-start gap-3 p-3 border border-gray-200 rounded-xl"
//             >
//               <img
//                 src={user.avatar}
//                 alt="user"
//                 className="md:w-10 md:h-10 h-6 w-6 rounded-full object-cover"
//               />
//               <div>
//                 <p className="md:text-sm text-[9px] font-semibold">
//                   {user.name}
//                 </p>
//                 <p className="md:text-xs text-[7px] text-[#949494]">
//                   {user.designation}
//                 </p>
//                 <p className=" md:text-xs text-[7px] mt-1">{comment}</p>
//                 <div className="flex gap-3 mt-1 text-[7px] md:text-xs">
//                   <button className="text-[#FA003F]">Like</button>
//                   <button
//                     onClick={() => setActiveReplyBox(index)}
//                     className="text-[#949494]"
//                   >
//                     Reply
//                   </button>
//                 </div>

//                 {/* Reply Input Box */}
//                 {activeReplyBox === index && (
//                   <div className="mt-2 ml-2 flex items-start gap-2">
//                     <img
//                       src={user.avatar}
//                       className="md:h-10 md:w-10 h-6 w-6 rounded-full"
//                     />

//                     <div className="flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-3 py-1 flex items-center">
//                       <input
//                         type="text"
//                         placeholder="Write a reply..."
//                         value={replyText[index] || ""}
//                         onChange={(e) =>
//                           setReplyText({
//                             ...replyText,
//                             [index]: e.target.value,
//                           })
//                         }
//                         className="flex-1 bg-transparent outline-none md:text-xs text-[8px]"
//                       />
//                       <button
//                         onClick={() => handleReplyPost(index)}
//                         className="text-white bg-[#F25A29] md:text-xs text-[.5rem] font-semibold px-3 py-1 rounded-full ml-2"
//                       >
//                         Post
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {/* Replies Section */}
//                 {replies[index]?.length > 0 && (
//                   <div className="mt-2 ml-8 space-y-2">
//                     {replies[index].map((reply, rIdx) => (
//                       <div key={rIdx} className="flex items-start gap-2">
//                         <img
//                           src={user.avatar}
//                           className="md:h-10 md:w-10 h-6 w-6 rounded-full"
//                         />

//                         <div className="bg-[#F5F5F5] md:px-3 px-1.5 md:py-2 py-1 rounded-xl border border-gray-200">
//                           <p className="md:text-xs text-[8px] font-semibold">{user.name}</p>
//                           <p className="md:text-xs text-[8px] text-[#949494]">{reply}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default JobseekerPost;
// Updated JobseekerPost.jsx with mobile drawer support

import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";
import profileLogo from "../../assets/profilelogoo.jpg";
import { useState } from "react";
import MobileCommentDrawer from "../../components/MobileCommentDrawer";
// import MobileCommentDrawer from "./MobileCommentDrawer"; // Import drawer component

const JobseekerPost = () => {
  const [comments, setComments] = useState([]);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [replies, setReplies] = useState({});
  const [replyText, setReplyText] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  const user = {
    name: "Vyshnav M",
    designation: "HR | Hiring Specialist | Tech",
    avatar: profileLogo,
    desc: "Thrilled to share our team's cutting-edge health tech project leveraging AI to improve patient outcomes! By analyzing large datasets, we're providing healthcare pros with valuable insights to inform their decision-making. Proud to be part of a community pushing the boundaries of what's possible in healthcare!",
    tags: ["#healthtech", "#AI", "#innovation"],
  };

  const handleReplyPost = (index) => {
    if (!replyText[index]?.trim()) return;
    const updatedReplies = { ...replies };
    if (!updatedReplies[index]) updatedReplies[index] = [];
    updatedReplies[index].push(replyText[index]);
    setReplies(updatedReplies);
    setReplyText({ ...replyText, [index]: "" });
    setActiveReplyBox(null);
  };

  return (
    <div className="w-full mx-auto bg-white border border-gray-200 shadow-md rounded-xl px-6 py-4">
      {/* Post Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <img
            src={user.avatar}
            alt="profile"
            className="md:w-[4.3125rem] md-h-[4.3125rem] max-sm:w-6 max-sm:h-6 rounded-full object-cover"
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
        <BsThreeDotsVertical className="text-[#949494] mt-1 text-lg cursor-pointer" />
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
          <FaRegHeart className="text-[16px] text-[#111115] h-[11px] w-[11px]  md:w-6 md:h-6" />
          Like
        </button>
        {/* Show drawer on mobile, comment box on tablet+ */}
        <button
          onClick={() => {
            if (window.innerWidth < 640) {
              setShowMobileDrawer(true);
            } else {
              setShowCommentBox(true);
            }
          }}
          className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
        >
          <img src={commentIcon} alt="comment" className="h-[11px] w-[11px] md:w-6 md:h-6" />
          Comment
        </button>
        <button className="flex items-center gap-2 md:text-[16px] text-[.5rem]">
          <img src={shareIcon} alt="share" className="h-[11px] w-[11px]  md:w-6 md:h-6" />
          Share
        </button>
      </div>

      {/* Tablet+ Comment Box */}
      <div className="hidden sm:block">
        {showCommentBox && (
          <div className="mt-4 flex items-start gap-3 w-full">
            <img
              src={user.avatar}
              alt="user"
              className="md:w-10 md:h-10 w-6 h-6 rounded-full object-cover"
            />
            <div className="flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-4 py-2 flex items-center">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Drop your comment"
                className="flex-1 bg-transparent outline-none text-sm"
              />
              <button
                onClick={() => {
                  if (commentText.trim()) {
                    setComments([...comments, commentText]);
                    setCommentText("");
                  }
                }}
                className="text-white bg-[#F25A29] md:text-sm text-[8px] font-semibold px-3 py-1.5 rounded-full ml-2"
              >
                Post
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tablet+ Comments */}
      <div className="hidden sm:block">
        {comments.length > 0 && (
          <div className="mt-4 space-y-3">
            {comments.map((comment, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 border border-gray-200 rounded-xl"
              >
                <img
                  src={user.avatar}
                  alt="user"
                  className="md:w-10 md:h-10 h-6 w-6 rounded-full object-cover"
                />
                <div>
                  <p className="md:text-sm text-[9px] font-semibold">{user.name}</p>
                  <p className="md:text-xs text-[7px] text-[#949494]">{user.designation}</p>
                  <p className=" md:text-xs text-[7px] mt-1">{comment}</p>
                  <div className="flex gap-3 mt-1 text-[7px] md:text-xs">
                    <button className="text-[#FA003F]">Like</button>
                    <button
                      onClick={() => setActiveReplyBox(index)}
                      className="text-[#949494]"
                    >
                      Reply
                    </button>
                  </div>
                  {activeReplyBox === index && (
                    <div className="mt-2 ml-2 flex items-start gap-2">
                      <img
                        src={user.avatar}
                        className="md:h-10 md:w-10 h-6 w-6 rounded-full"
                      />
                      <div className="flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-3 py-1 flex items-center">
                        <input
                          type="text"
                          placeholder="Write a reply..."
                          value={replyText[index] || ""}
                          onChange={(e) =>
                            setReplyText({ ...replyText, [index]: e.target.value })
                          }
                          className="flex-1 bg-transparent outline-none md:text-xs text-[8px]"
                        />
                        <button
                          onClick={() => handleReplyPost(index)}
                          className="text-white bg-[#F25A29] md:text-xs text-[.5rem] font-semibold px-3 py-1 rounded-full ml-2"
                        >
                          Post
                        </button>
                      </div>
                    </div>
                  )}
                  {replies[index]?.length > 0 && (
                    <div className="mt-2 ml-8 space-y-2">
                      {replies[index].map((reply, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2">
                          <img
                            src={user.avatar}
                            className="md:h-10 md:w-10 h-6 w-6 rounded-full"
                          />
                          <div>
                            <div className="bg-[#F5F5F5] md:px-3 px-1.5 md:py-2 py-1 rounded-xl border border-gray-200">
                              <p className="md:text-xs text-[8px] font-semibold">{user.name}</p>
                              <p className="md:text-xs text-[8px] text-[#949494]">{reply}</p>
                            </div>
                            <div className="flex gap-3 mt-1 ml-2 text-[7px] md:text-xs">
                              <button className="text-[#FA003F]">Like</button>
                              <button className="text-[#949494]">Reply</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {showMobileDrawer && (
        <MobileCommentDrawer
          onClose={() => setShowMobileDrawer(false)}
          comments={comments}
          setComments={setComments}
          user={user}
        />
      )}
    </div>
  );
};

export default JobseekerPost;
