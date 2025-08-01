import React, { useState } from "react";
import UserProfileCard from "./UserProfileCard";
import UserPosts from "./UserPosts";
import UserComments from "./UserComments";
import userData from "../../../data/admin-data/user-profile.json";

const ProfileView = () => {
  const [tab, setTab] = useState("posts");
  console.log(userData)

  return (
    <div className="mx-auto p-4 space-y-6">
      {/* Profile Card */}
      <UserProfileCard user={userData} />

      {/* Tabs */}
      <div className="w-[737px] border-b flex gap-6 font-urbanist font-semibold text-sm mt-2">
        <button
          onClick={() => setTab("posts")}
          className={`pb-2 transition-all ${
            tab === "posts"
              ? "text-[#F25A29] border-b-2 border-[#F25A29]"
              : "text-[#949494]"
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setTab("comments")}
          className={`pb-2 transition-all ${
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
