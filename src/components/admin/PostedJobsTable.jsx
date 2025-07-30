import React, { useState } from "react";
import jobs from "../../data/admin-data/postedJobs.json";
import { IoEyeSharp } from "react-icons/io5";
import { FaPen } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";

const PostedJobsTable = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleJobs = showAll ? jobs : jobs.slice(0, 3);

  return (
    <div
      className="rounded-2xl p-4 shadow-[0px_4px_30px_0px_rgba(0,0,0,0.15)]"
      style={{
        width: "1076px",
        height: "273px",
        opacity: 1,
        background:
          "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
        borderRadius: "16px",
        position: "relative",
      }}
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b text-[#1E1E1E] font-medium font-urbanist text-[20px] leading-[100%]">
            <th className="py-3">Company Name</th>
            <th className="py-3">Job Role</th>
            <th className="py-3">Location</th>
            <th className="py-3">Status</th>
            <th className="py-3">Applications</th>
            <th className="py-3 text-right pr-4 align-top">
              <button
                className="font-urbanist font-medium"
                style={{
                  width: "67px",
                  height: "17px",
                  fontSize: "14px",
                  lineHeight: "1",
                  color: "#F25A29",
                  backgroundColor: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.textDecoration = "underline")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.textDecoration = "none")
                }
              >
                View more
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleJobs.map((job, idx) => (
            <tr
              key={idx}
              className="group border-b hover:bg-[#F25A2908] transition-all duration-200"
              style={{ height: "67px" }}
            >
              <td className="py-3 align-middle">{job.company}</td>
              <td className="py-3 align-middle">{job.role}</td>
              <td className="py-3 align-middle">{job.location}</td>
              <td className="py-3 align-middle">{job.status}</td>
              <td className="py-3 align-middle">{job.applications}</td>
              <td className="py-3 text-right pr-4">
                <div className="flex justify-end gap-3 text-[#727272] group-hover:text-[#444648]">
                  <span
                    title="View"
                    className="cursor-pointer"
                    style={{
                      width: "24px",
                      height: "24px",
                      opacity: 1,
                    }}
                  >
                    <IoEyeSharp size={24} />
                  </span>

                  <span
                    title="Edit"
                    className="cursor-pointer"
                    style={{
                      width: "24px",
                      height: "24px",
                      opacity: 1,
                    }}
                  >
                    <FaPen size={20} />
                  </span>

                  <span
                    title="Delete"
                    className="cursor-pointer"
                    style={{
                      width: "24px",
                      height: "24px",
                      opacity: 1,
                    }}
                  >
                    <RiDeleteBinFill size={22} />
                  </span>

                  <span
                    title="More"
                    className="cursor-pointer flex items-center justify-center"
                    style={{
                      width: "24px",
                      height: "24px",
                      opacity: 1,
                      fontSize: "24px",
                    }}
                  >
                    ⋯
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PostedJobsTable;
