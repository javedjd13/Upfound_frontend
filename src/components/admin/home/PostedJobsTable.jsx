import { useEffect, useState } from "react";
import jobs from "../../../data/admin-data/postedJobs.json";
import { IoEyeSharp } from "react-icons/io5";
import { FaPen } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";

const PostedJobsTable = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleJobs = showAll
    ? jobs
    : isMobile
    ? jobs.slice(0, 6)
    : jobs.slice(0, 3);

  return (
    <div className="w-full overflow-hidden">
      <div
        className="min-w-[343px] sm:w-full rounded-[6px] sm:rounded-[16px] bg-white shadow-md p-2 sm:p-4"
        style={{
          background:
            "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
        }}
      >
        {/* Scrollable wrapper */}
        <div className="overflow-y-auto max-h-[360px] sm:max-h-[300px]">
          <table className="w-full text-left text-[6px] sm:text-sm font-[Urbanist]">
            <thead>
              <tr className="border-b text-[#000000] font-medium leading-none text-[6px] sm:text-[20px]">
                <th className="py-1 sm:py-2 px-1 sm:px-3">Company Name</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Job Role</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Location</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Status</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Applications</th>
                
                <th className="py-1 sm:py-2 px-1 sm:px-3 text-right">
                  <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="text-[#F25A29] font-medium text-[6px] sm:text-[14px] hover:underline"
                    style={{ background: "transparent" }}
                  >
                    {showAll ? "Show Less" : "View more"}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleJobs.map((job, idx) => (
                <tr
                  key={idx}
                  className="group border-b hover:bg-[#F25A2908] transition-all duration-200 h-[24px] sm:h-[67px]"
                >
                  <td className="px-1 sm:px-3 align-middle">{job.company}</td>
                  <td className="px-1 sm:px-3 align-middle">{job.role}</td>
                  <td className="px-1 sm:px-3 align-middle">{job.location}</td>
                  <td className="px-1 sm:px-3 align-middle">{job.status}</td>
                  <td className="px-1 sm:px-3 align-middle">
                    {job.applications}
                  </td>
                  <td className="px-1 sm:px-3 text-right">
                    <div className="flex justify-center gap-1 sm:gap-3 text-[#727272] group-hover:text-[#444648]">
                      <span
                        title="View"
                        className="cursor-pointer flex items-center justify-center w-[24px] h-[24px] text-[9px] sm:text-[20px]"
                      >
                        <IoEyeSharp />
                      </span>
                      <span
                        title="Edit"
                        className="cursor-pointer flex items-center justify-center w-[24px] h-[24px] text-[9px] sm:text-[20px]"
                      >
                        <FaPen />
                      </span>
                      <span
                        title="Delete"
                        className="cursor-pointer flex items-center justify-center w-[24px] h-[24px] text-[9px] sm:text-[20px]"
                      >
                        <RiDeleteBinFill />
                      </span>
                      <span
                        title="More"
                        className="cursor-pointer flex items-center justify-center w-[24px] h-[24px] text-[9px] sm:text-[20px]"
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
      </div>
    </div>
  );
};

export default PostedJobsTable;


