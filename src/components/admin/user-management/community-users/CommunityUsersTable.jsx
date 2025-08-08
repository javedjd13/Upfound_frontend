import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { IoEyeSharp } from "react-icons/io5";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import users from "../../../../data/admin-data/user-management-communityUsers.json";

const ActionButtons = memo(({ userId }) => (
  <div className="flex flex-nowrap items-center gap-1 sm:gap-2 font-urbanist overflow-x-auto no-scrollbar">
    <button
      className="min-w-[14px] sm:min-w-[60px] h-[9px] sm:h-[24px] px-1 sm:px-2 text-[6px] sm:text-[10px] font-medium bg-[#F25A29] text-white rounded-md flex items-center justify-center"
      type="button"
    >
      Block
    </button>
    <button
      className="min-w-[14px] sm:min-w-[60px] h-[9px] sm:h-[24px] px-1 sm:px-2 text-[6px] sm:text-[10px] font-medium text-[#F25A29] border border-[#F25A29] bg-white rounded-md flex items-center justify-center"
      type="button"
    >
      Unblock
    </button>
    <NavLink
      to={`user-profile`}
      className="h-[20px] sm:h-[24px] px-1 sm:px-2 text-[6px] sm:text-[10px] font-medium text-[#F25A29] underline rounded-md flex items-center justify-center"
    >
      View
      <span
        title="View"
        className="cursor-pointer text-[#727272] hover:text-[#444648] flex items-center justify-center"
      >
        <IoEyeSharp className="w-[6px] sm:w-[24px]" />
      </span>
    </NavLink>
    <div className="flex items-center gap-1 sm:gap-2 ml-1">
      <span
        title="More"
        className="cursor-pointer text-[#727272] hover:text-[#444648] flex items-center justify-center text-lg sm:text-xl w-[6px] sm:w-6 h-[18px] sm:h-6"
      >
        ⋯
      </span>
    </div>
  </div>
));

const CommunityUsersTable = () => (
  <div className="mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 max-w-[1076px]">
    {/* Header */}
    <div className="flex justify-between items-center flex-wrap gap-3">
      <h1 className="text-[20px] sm:text-[32px] font-semibold leading-tight font-urbanist">
        Community Users
      </h1>
      <button
        className="text-[14px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist"
        type="button"
      >
        Filter
        <HiAdjustmentsHorizontal className="text-base sm:text-xl" />
      </button>
    </div>

    {/* Table */}
    <div
      className="bg-white rounded-[8px] sm:rounded-[10px] shadow-md p-2 sm:p-6 overflow-x-auto"
      style={{
        background:
          "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
      }}
    >
      <table className="min-w-full table-fixed text-left">
        <thead className="border-b text-black font-medium font-urbanist text-[10px] sm:text-[16px]">
          <tr>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
              Name
            </th>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
              Anonymous
            </th>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
              Communities
            </th>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
              Posts
            </th>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap hidden sm:table-cell">
              Comments
            </th>
            <th className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap"></th>
          </tr>
        </thead>
        <tbody className="text-[6px] sm:text-[14px] font-medium font-urbanist text-black">
          {users.map((user, idx) => (
            <tr
              key={user.id || idx}
              className="border-b h-[32px] sm:h-[67px] hover:bg-[#F25A2908] transition"
            >
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap">
                {user.name}
              </td>
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap">
                {user.anonymous}
              </td>
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap">
                {user.communities}
              </td>
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap">
                {user.posts}
              </td>
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap hidden sm:table-cell">
                {user.comments}
              </td>
              <td className="px-1 sm:px-2 py-1 whitespace-nowrap">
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
