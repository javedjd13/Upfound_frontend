// import React from "react";
// import { BsThreeDotsVertical } from "react-icons/bs";

// const SinglePost = ({ data }) => {

//   return (
//     <div className="flex flex-col gap-y-4 border-[0.5px] border-lightgray-icon rounded-[20px] py-3 px-4">
//       {/* ------ upper post details ---- */}

//       <div className="flex flex-col gap-y-3">
//         {/* ----- profile photo and name and menu------ */}

//         <div className="flex justify-between items-center">
//           {/* ---- profile pic side ---- */}

//           <div className="flex gap-x-2">
//             <div className="w-[46px] h-[46px] rouded-full">
//               <img src={data.user} alt={data.name} className="w-full h-full object-cover" />
//             </div>

//             <div className="flex flex-col text-lightgray-text ">

//                 <span className="text-base font-bold">{data.name}</span>
//                 <span className="text-[12px] font-normal">{data.designation}</span>

//             </div>
//           </div>

//           {/* ----- menu icon ----- */}

//           <span onClick={() => console.log("menu opens")}>
//             <BsThreeDotsVertical />
//           </span>
//         </div>

//         {/* ----- description side --- */}
//         <p className="text-[12px] font-normal leading-[20px] text-lightgray-text">
//             {data.desc}
//         </p>

//         {/* ------ post img ----- */}
//         <div className="rounde-[6px] h-[150px] ">

//             <img src={data.post_img} alt={data.title} className="w-full h-full object-cover"/>

//         </div>
//       </div>

//       {/* ------ likes , comments and share ----- */}

//       <div className="">

//         {/* Here I have to add community like comment share  */}

//       </div>
//     </div>
//   );
// };

// export default SinglePost;
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { BiComment } from "react-icons/bi";
import { LuShare2 } from "react-icons/lu";
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";

const SinglePost = ({ data }) => {
  return (
    <div className="flex flex-col gap-4 rounded-2xl p-4 w-full bg-white border-[0.5px] border-[#949392] shadow-[0_4px_20px_0px_rgba(0,0,0,0.1)]">
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <img
            src={data.user}
            alt={data.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-urbanist font-semibold text-[16px] leading-[100%] tracking-[0px] text-[#111115] mb-1">
              {data.name}
            </h2>

            <p className="font-urbanist font-medium text-[12px] leading-[100%] tracking-[0px] text-[#949494]">
              {data.designation}
            </p>
            <p className="font-urbanist font-semibold text-[10px] leading-[100%] tracking-[0px] text-[#949494] mt-1">
              8hr ago
            </p>
          </div>
        </div>
        <BsThreeDotsVertical className="text-[#949494] cursor-pointer" />
      </div>

      {/* Description */}
      <div className="font-urbanist font-medium text-base leading-[100%] tracking-[0px] text-[#949494] whitespace-pre-line">
        {data.desc}
        <br />
        <span className="text-[#3A3ADB] font-urbanist font-medium text-base leading-[100%] tracking-[0px]whitespace-pre-line mt-1">
          {data.tag}
        </span>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-around border-t pt-3 text-sm text-[#949494]">
        <button className="flex items-center gap-1 font-urbanist font-semibold text-[16px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <FaHeart className="text-lg text-[#FA003F]" />
          Like
        </button>

        <button className="flex items-center gap-1 font-urbanist font-semibold text-[16px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <img src={commentIcon} alt="commentIcon" />
          Comment
        </button>

        <button className="flex items-center gap-1 font-urbanist font-semibold text-[16px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <img src={shareIcon} alt="shareIcon" />
          Share
        </button>
      </div>
    </div>
  );
};

export default SinglePost;
