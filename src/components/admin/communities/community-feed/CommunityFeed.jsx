import React, { useState } from "react";
import data from "../../../../data/admin-data/communityFeed.json";
import { FaUsers } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import companyLogo from "../../../../assets/company-logo.jpg";
import SinglePost from "../../../community/SinglePost";
import WeeklyUpdates from "../WeeklyUpdates";
import { useNavigate } from "react-router";

// mock posts data
import user from "../../../../assets/userIcon2.jpg";
import userLogo from "../../../../assets/user_logo.jpg";
import logoFall from "../../../../assets/profile.png";
import postImg from "../../../../assets/post-img.png";

const postsData = {
  Popular: [
    {
      id: 1,
      title: "Popular Post 1",
      name: "Dhruva M",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!"`,
      likes: 240,
      comments: 150,
      tag: `#jobopening #frontenddeveloper"`,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 2,
      title: "Popular Post 2",
      name: "Anonymous User",
      desc: `"Exciting Opportunity for a Frontend Developer!..."`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,
      user: logoFall,
      post_img: postImg,
      share: 6,
    },
    {
      id: 3,
      title: "Popular Post 3",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!..."`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
  ],
  New: [
    {
      id: 6,
      title: "New Post 1",
      name: "John Doe",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!..."`,
      likes: 120,
      comments: 60,
      tag: `#jobopening #frontenddeveloper"`,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 7,
      title: "New Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!..."`,
      likes: 90,
      comments: 40,
      tag: `#jobopening #frontenddeveloper"`,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
  ],
};

const CommunityFeed = () => {
  const { company } = data;
  const [tab, setTab] = useState("popular");
  const navigate = useNavigate();

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6 lg:gap-8">
      {/* Left Column */}
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center space-y-6 w-full max-w-[737px]">
          {/* Company Header Card */}
          <div className="w-full bg-white rounded-xl border border-[#e0e0e0] shadow-sm px-4 sm:px-6 pt-6 pb-4 relative">
            {/* Company Logo */}
            <img
              src={companyLogo}
              alt="Company Logo"
              className="w-[30px] h-[30px] rounded-full border border-[#4F4F50] absolute top-[17.5px] left-[23.5px] object-cover"
            />

            {/* Company Name */}
            <div className="flex justify-center mt-[4px]">
              <h2 className="font-urbanist font-semibold text-[14px] sm:text-[28px] leading-[100%] text-[#202022]">
                {company.name}
              </h2>
            </div>

            {/* Divider */}
            <hr className="mt-4 border border-t-[0.5px] sm:border-t-[1px] border-[#787878] border-opacity-50" />

            {/* Company Stats */}
            <div className="flex sm:flex-row justify-center gap-2 sm:gap-8 mt-6 text-[12px] sm:text-[16px] text-[#949392] font-urbanist font-semibold text-center">
              <span className="flex items-center gap-1 justify-center">
                <FaUsers className="text-[#949494]" />
                Members - {company.members}
              </span>{" "}
              |
              <span className="flex items-center gap-1 justify-center">
                <span className="text-[#2FCB00]">●</span> Active - {company.active}
              </span>{" "}
              |
              <span className="flex items-center gap-1 justify-center">
                <IoIosAddCircleOutline className="text-[#949494]" />
                Posts - {company.posts}
              </span>
            </div>
          </div>

          {/* Thought Input */}
          <input
            type="text"
            placeholder="Share your thoughts"
            className="w-full max-w-[612px] h-[48px] sm:h-[62px] bg-white border border-[#d0d0d0] rounded-full px-4 sm:px-6 py-2 sm:py-4 text-[14px] sm:text-[16px] placeholder:text-[#949494] font-urbanist focus:outline-none"
          />

          {/* Tab Selector */}
          <div className="w-full max-w-[612px] border-b flex gap-6 font-urbanist font-semibold text-sm mt-1 mb-1">
            <button
              onClick={() => setTab("popular")}
              className={`pb-2 transition-all ${
                tab === "popular"
                  ? "text-[#F25A29] border-b-2 border-[#F25A29]"
                  : "text-[#949494]"
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => setTab("new")}
              className={`pb-2 transition-all ${
                tab === "new"
                  ? "text-[#F25A29] border-b-2 border-[#F25A29]"
                  : "text-[#949494]"
              }`}
            >
              New
            </button>
          </div>

          {/* Posts Feed */}
          <div className="w-full space-y-4">
            {(tab === "popular" ? postsData.Popular : postsData.New).map((post) => (
              <SinglePost
                data={post}
                key={post.id}
                onProfileClick={() =>
                  navigate(`/community/view-profile/${post.id}`)
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:block w-full lg:w-[300px] pt-4 lg:pt-[10px]">
        <WeeklyUpdates />
      </div>
    </div>
  );
};

export default CommunityFeed;
