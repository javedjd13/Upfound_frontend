// src/pages/Admin/Dashboard.jsx
import React, { useState } from "react";
import Sidebar from "../../components/common/Sidebar";
import Navbar from "../../components/common/Navbar";
import AdminDashboard from "../../components/admin/Dashboard";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-20"
        } bg-white border-r`}
      >
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-auto">
        {/* Navbar */}
        <div className="border-b shadow-sm">
          <Navbar />
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#F0F0F0] flex justify-center items-start">
          <div
            className="rounded-xl"
            style={{
              width: "1077px",
              height: "949px",
              marginTop: "75px",
              transition: "margin-left 0.3s ease",
              marginLeft: isSidebarOpen ? "0px" : "-44px", // Optional shift
            }}
          >
            <AdminDashboard isSidebarOpen={isSidebarOpen} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
