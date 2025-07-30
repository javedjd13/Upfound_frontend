import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { IoEyeSharp } from "react-icons/io5";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import users from "../../../data/admin-data/user-management-communityUsers.json";

// Pass userId as prop for dynamic routing and future extensibility
const ActionButtons = memo(({ userId }) => (
  <div className="flex flex-wrap items-center gap-2 font-urbanist">
    <button
      className="w-[60px] h-[24px] px-2 text-[10px] font-medium bg-[#F25A29] text-white rounded-md flex items-center justify-center"
      type="button"
    >
      Block
    </button>
    <button
      className="w-[60px] h-[24px] px-2 text-[10px] font-medium text-[#F25A29] border border-[#F25A29] bg-white rounded-md flex items-center justify-center"
      type="button"
    >
      Unblock
    </button>
    <NavLink
      to={`/user-profile/${userId}`}
      className="h-[24px] px-2 text-[10px] font-medium text-[#F25A29] underline rounded-md flex items-center justify-center"
    >
      View
    </NavLink>
    <div className="flex items-center gap-2 ml-1">
      <span
        title="View"
        className="cursor-pointer text-[#727272] hover:text-[#444648] flex items-center justify-center"
      >
        <IoEyeSharp size={16} />
      </span>
      <span
        title="More"
        className="cursor-pointer text-[#727272] hover:text-[#444648] flex items-center justify-center text-xl w-6 h-6"
      >
        ⋯
      </span>
    </div>
  </div>
));

const CommunityUsersTable = () => (
  <div className="mx-auto px-4 py-6 space-y-6 max-w-[1076px]">
    {/* Header */}
    <div className="flex justify-between items-center flex-wrap gap-3">
      <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[100%] font-urbanist">
        Community Users
      </h1>
      <button
        className="text-[16px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist"
        type="button"
      >
        Filter
        <span className="text-xl">
          <HiAdjustmentsHorizontal />
        </span>
      </button>
    </div>

    {/* Table Container */}
    <div
      className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 overflow-x-auto"
      style={{
        background: `linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)),
                     linear-gradient(0deg, #FFFFFF, #FFFFFF)`,
      }}
    >
      <table className="min-w-full text-left table-auto">
        <thead className="border-b text-black text-[16px] sm:text-[20px] font-medium leading-none font-urbanist">
          <tr>
            <th className="py-3 px-2 whitespace-nowrap">Name</th>
            <th className="py-3 px-2 whitespace-nowrap">Anonymous</th>
            <th className="py-3 px-2 whitespace-nowrap">Communities</th>
            <th className="py-3 px-2 whitespace-nowrap">Posts</th>
            <th className="py-3 px-2 whitespace-nowrap">Comments</th>
            <th className="py-3 px-2 whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody className="text-[14px] sm:text-[16px] font-medium leading-none font-urbanist text-black">
          {users.map((user, idx) => (
            <tr key={user.id || idx} className="border-b h-[67px]">
              <td className="py-3 px-2 whitespace-nowrap">{user.name}</td>
              <td className="px-2 whitespace-nowrap">{user.anonymous}</td>
              <td className="px-2 whitespace-nowrap">{user.communities}</td>
              <td className="px-2 whitespace-nowrap">{user.posts}</td>
              <td className="px-2 whitespace-nowrap">{user.comments}</td>
              <td className="px-2 whitespace-nowrap">
                <ActionButtons userId={user.id || idx} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default CommunityUsersTable;
