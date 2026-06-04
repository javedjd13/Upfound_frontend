import React, { useState } from "react";
import UserProfileCard from "../../UserProfileCard";
import UserPosts from "./UserPosts";
import UserComments from "./UserComments";
import userData from "../../../../../data/admin-data/user-profile.json";

const ProfileView = () => {
  const [tab, setTab] = useState("posts");

  return (
    <div className="w-full max-w-[997px] mx-auto px-2 sm:px-4 py-4 space-y-4 sm:space-y-6">
      {/* Profile Card */}
      <UserProfileCard user={userData} />

      {/* Tabs */}
      <div className="w-full border-b flex gap-4 sm:gap-6 font-urbanist font-semibold text-[12px] sm:text-sm mt-2 overflow-x-auto">
        <button
          onClick={() => setTab("posts")}
          className={`pb-1 sm:pb-2 transition-all whitespace-nowrap ${
            tab === "posts"
              ? "text-[#F25A29] border-b-2 border-[#F25A29]"
              : "text-[#949494]"
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setTab("comments")}
          className={`pb-1 sm:pb-2 transition-all whitespace-nowrap ${
            tab === "comments"
              ? "text-[#F25A29] border-b-2 border-[#F25A29]"
              : "text-[#949494]"
          }`}
        >
          Comments
        </button>
      </div>

      {/* Tab Content */}
      {tab === "posts" ? (
        <UserPosts
          posts={userData.posts}
          name={userData.name}
          role={userData.role}
          avatar={userData.avatar}
        />
      ) : (
        <UserComments
          comments={userData.comments}
          name={userData.name}
          role={userData.role}
          avatar={userData.avatar}
        />
      )}
    </div>
  );
};

export default ProfileView;
