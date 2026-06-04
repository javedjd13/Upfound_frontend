import { useState } from "react";
import CommunityProfileCard from "./CommunityProfileCard";
import JobseekerPost from "./JobseekerPosts";
import ProfileCommunityBanner from "./ProfileCommunityBanner";
import CommentCard from "./CommentCard";

const postsData = {
  Posts: [
    {
      id: 1,
      name: "John Doe",
      designation: "Frontend Developer | Tech",
      desc: "Just wrapped up a cool side project on React and Tailwind!",
      tag: "#react #frontend",
      user: "/dummy-user.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      designation: "UI/UX Designer",
      desc: "Exploring new UX patterns for mobile apps.",
      tag: "#design #ux",
      user: "/dummy-user2.jpg",
    },
  ],
  Comments: [
    {
      id: 1,
      name: "Vyshnav M",
      designation: "HR | Hiring Specialist | Tech",
      time: "8hr ago",
      desc: "Congrats Akshay so Happy For you!!!",
      avatar: "/dummy-user.jpg",
    },
  ],
};

const CommunityProfileView = () => {
  const [activeTab, setActiveTab] = useState("Posts");

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 md:p-6 max-sm:mt-12.5">
      <div className="w-full lg:max-w-3xl flex flex-col gap-6">
        <CommunityProfileCard />

        {/* Mobile screen Banner */}
        <div className="block sm:hidden w-full max-w-sm">
          <ProfileCommunityBanner />
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-300 text-sm font-semibold pb-5">
          {Object.keys(postsData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 border-b-2 font-urbanist md:text-[1.0625rem] text-[.875rem] transition-all duration-300 ${
                activeTab === tab
                  ? "border-[#F25A29] text-[#F25A29]"
                  : "border-transparent text-[#949494]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4">
          {activeTab === "Posts" &&
            postsData.Posts.map((post) => (
              <JobseekerPost key={post.id} data={post} />
            ))}

          {activeTab === "Comments" &&
            postsData.Comments.map((comment) => (
              <CommentCard key={comment.id} data={comment} />
            ))}
        </div>
      </div>

      {/* Right Banner */}
      <div className="hidden sm:block w-full max-w-sm">
        <ProfileCommunityBanner />
      </div>
    </div>
  );
};

export default CommunityProfileView;
