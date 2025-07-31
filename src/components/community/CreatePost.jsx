// import { FaVideo } from "react-icons/fa";
// import { MdPhoto } from "react-icons/md";
// import { MdArticle } from "react-icons/md";
// import userIcon from "../../assets/userIcon.jpg";
// import { Link } from "react-router";

// const CreatePost = () => {
//   return (
//     <div className="bg-white border border-[#949392] shadow-[0px_4px_20px_0px_#0000001A] rounded-xl p-4 w-full">
//       {/* Top: Avatar + Input */}
//       <div className="flex items-center gap-3 mb-4">
//         <img
//           src={userIcon}
//           alt="User"
//           className="w-11 h-11 rounded-full object-cover border-[1.11px] border-[#949494]"
//         />
//         {/* <Link to={"/sharePostPopup"}> */}
//         <input
//           type="text"
//           placeholder="Create a post"
//           className="flex-1 bg-[background: #FFFFFF;
//           ] border border-[#949494] rounded-[32px] px-4 py-2 text-sm sm:text-base text-gray-700 placeholder-gray-400 w-[1.25rem]"
//         />
//         {/* </Link> */}
//       </div>

//       {/* Bottom: Actions */}
//       <div className="flex justify-around pt-3 text-sm sm:text-base">
//         <button className="flex items-center gap-2">
//           <FaVideo className="text-[#6E9B54] text-2xl" />
//           <span className="font-urbanist font-semibold text-[16px] leading-none text-[#949392]">
//             Video
//           </span>
//         </button>
//         <button className="flex items-center gap-2">
//           <MdPhoto className="text-[#158AB8] text-2xl" />
//           <span className="font-urbanist font-semibold text-[16px] leading-none text-[#949392]">
//             Photo
//           </span>
//         </button>
//         <button className="flex items-center gap-2">
//           <MdArticle className="text-[#F25A29] text-2xl" />
//           <span className="font-urbanist font-semibold text-[16px] leading-none text-[#949392]">
//             Write content
//           </span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CreatePost;
import { FaVideo } from "react-icons/fa";
import userIcon from "../../assets/userIcon.jpg";
import { MdPhoto } from "react-icons/md";
import { MdArticle } from "react-icons/md";

const CreatePost = ({ onOpenPopup }) => {
  return (
    <div className="bg-white border border-[#949392] shadow-[0px_4px_20px_0px_#0000001A] rounded-xl p-4 w-full">
      {/* Top: Avatar + Input */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={userIcon}
          alt="User"
          className="w-11 h-11 rounded-full object-cover border-[1.11px] border-[#949494]"
        />
        <input
          type="text"
          placeholder="Create a post"
          className="flex-1 border border-[#949494] rounded-[32px] px-4 py-2 text-sm text-gray-700 placeholder-gray-400"
          onClick={onOpenPopup}
          readOnly
        />
      </div>

      {/* Bottom: Actions */}
      <div className="flex justify-around pt-3 text-sm sm:text-base">
        <button className="flex items-center gap-2" onClick={onOpenPopup}>
          <FaVideo className="text-[#6E9B54] text-2xl" />
          <span className="font-semibold text-[#949392]">Video</span>
        </button>
        <button className="flex items-center gap-2" onClick={onOpenPopup}>
          <MdPhoto className="text-[#158AB8] text-2xl" />
          <span className="font-semibold text-[#949392]">Photo</span>
        </button>
        <button className="flex items-center gap-2" onClick={onOpenPopup}>
          <MdArticle className="text-[#F25A29] text-2xl" />
          <span className="font-semibold text-[#949392]">Write content</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
