import React, { useState, useRef, useEffect } from "react";
import data from "../../data/admin-data/jobSeekers.json";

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
    <div className="flex items-center gap-3 whitespace-nowrap relative">
      <button
                    className="text-xs font-medium px-3 py-1 border rounded-md transition-all duration-150
                   text-orange-500 group-hover:bg-[#F25A29] group-hover:text-white"
                    style={{
                      border: "1px solid #F25A29",
                      height: "24px",
                    }}
                  >
                    Reset password
                  </button>

                  <button
                    className="text-xs font-medium px-3 py-1 border rounded-md transition-all duration-150
                   text-orange-500 group-hover:bg-[#F25A29] group-hover:text-white"
                    style={{
                      border: "1px solid #F25A29",
                      height: "24px",
                    }}
                  >
                    Deactivate
                  </button>

      <span
        onClick={() => setShowDropdown(!showDropdown)}
        className="text-xl font-bold cursor-pointer hover:bg-gray-200 rounded px-2 transition"
        title="More"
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
          className="absolute top-8 right-0 w-32 bg-white rounded-lg shadow-lg py-2 z-10"
          style={{
            borderRadius: "12px",
            width: "140px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          {["View", "Edit", "Delete", "Flag"].map((item) => (
            <div
              key={item}
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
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
  
  return (
    <div
      className="px-6 pt-4 pb-2 "
      style={{
        width: "1076px",
        height: "273px",
        borderRadius: "16px",
        background:
          "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
        overflow: "hidden",
      }}
    >
      {/* View more aligned top-right */}
      

      <table
        className="w-full text-sm text-left"
        style={{
          background:
            "linear-gradient(0deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.34)), linear-gradient(0deg, #FFFFFF, #FFFFFF)",
        }}
      >
        <thead>
          <tr className="border-b text-[#000000] text-[20px] font-medium leading-none font-[Urbanist]">
            <th className="py-2 px-3">Name</th>
            <th className="py-2 px-3">Email</th>
            <th className="py-2 px-3">City</th>
            <th className="py-2 px-3">Phone</th>
            <th className="py-2 px-3">AI Fit Score</th>
            <th className="py-2 px-3">Profile Status</th>
            <th className="py-2 px-3">Resume</th>
            <th className="py-2 px-3">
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
          {data.slice(0, 3).map((seeker, idx) => (
            <tr
              key={idx}
              className="group border-b hover:bg-[#F25A2908] transition-all duration-200"
              style={{ height: "67px" }}
            >
              <td className="px-3 font-medium align-middle">{seeker.name}</td>
              <td className="px-3 align-middle">{seeker.email}</td>
              <td className="px-3 align-middle">{seeker.city}</td>
              <td className="px-3 align-middle">{seeker.phone}</td>
              <td
                className={`px-3 font-semibold align-middle ${
                  seeker.score >= 80
                    ? "text-green-600"
                    : seeker.score >= 50
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {seeker.score}%
              </td>
              <td className="px-3 align-middle">{seeker.status}</td>
              <td className="px-3 align-middle text-[#444648]">📄 PDF</td>
              <td className="px-3 align-middle">
                <ActionsCell/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobSeekersTable;
