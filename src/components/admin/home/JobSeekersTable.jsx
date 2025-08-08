import React, { useState, useRef, useEffect } from "react";
import data from "../../../data/admin-data/jobSeekers.json";

const ActionsCell = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-2 sm:gap-3 whitespace-nowrap relative">
      <button
        className="text-[6px] sm:text-xs font-medium px-2 sm:px-3 py-1 border rounded-md text-orange-500 transition-all duration-150 h-[9px] sm:h-[24px]"
        style={{ border: "1px solid #F25A29" }}
      >
        Reset
      </button>
      <button
        className="text-[6px] sm:text-xs font-medium px-2 sm:px-3 py-1 border rounded-md text-orange-500 transition-all duration-150 h-[9px] sm:h-[24px]"
        style={{ border: "1px solid #F25A29" }}
      >
        Deactivate
      </button>
      <span
        onClick={() => setShowDropdown(!showDropdown)}
        className="text-[8px] sm:text-xl font-bold cursor-pointer hover:bg-gray-200 rounded px-1.5 transition"
        style={{
          width: "24px",
          height: "24px",
          lineHeight: "24px",
          display: "inline-block",
          textAlign: "center",
        }}
      >
        ⋯
      </span>

      {showDropdown && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-2 rounded-xl bg-white shadow-lg z-10 w-[140px] sm:w-[160px]"
        >
          {["View", "Edit", "Delete", "Flag"].map((item) => (
            <div
              key={item}
              className="px-4 py-2 text-[10px] sm:text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const JobSeekersTable = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleData = showAll
    ? data
    : isMobile
    ? data.slice(0, 6)
    : data.slice(0, 3);

  return (
    <div className="w-full overflow-hidden">
      <div
        className="min-w-[343px] sm:w-full rounded-[6px] sm:rounded-[16px] bg-white shadow-md p-2 sm:p-4"
        style={{
          background:
            "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
        }}
      >
        {/* Scroll wrapper */}
        <div
          className={`overflow-y-auto ${
            showAll ? "max-h-[360px] sm:max-h-[300px]" : ""
          }`}
        >
          <table className="w-full text-left text-[6px] sm:text-sm font-[Urbanist]">
            <thead>
              <tr className="border-b text-[#000000] font-medium leading-none text-[6px] sm:text-[20px]">
                <th className="py-1 sm:py-2 px-1 sm:px-3">Name</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Email</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">City</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Phone</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">AI Fit Score</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Profile Status</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">Resume</th>
                <th className="py-1 sm:py-2 px-1 sm:px-3">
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
              {visibleData.map((seeker, idx) => (
                <tr
                  key={idx}
                  className="group border-b hover:bg-[#F25A2908] transition-all duration-200 h-[24px] sm:h-[67px]"
                >
                  <td className="px-1 sm:px-3 font-medium align-middle">
                    {seeker.name}
                  </td>
                  <td className="px-1 sm:px-3 align-middle">{seeker.email}</td>
                  <td className="px-1 sm:px-3 align-middle">{seeker.city}</td>
                  <td className="px-1 sm:px-3 align-middle">{seeker.phone}</td>
                  <td
                    className={`px-1 sm:px-3 font-semibold align-middle ${
                      seeker.score >= 80
                        ? "text-green-600"
                        : seeker.score >= 50
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {seeker.score}%
                  </td>
                  <td className="px-1 sm:px-3 align-middle">{seeker.status}</td>
                  <td className="px-1 sm:px-3 align-middle text-[#444648]">
                    📄 {seeker.resume}
                  </td>
                  <td className="px-1 sm:px-3 align-middle">
                    <ActionsCell />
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

export default JobSeekersTable;
