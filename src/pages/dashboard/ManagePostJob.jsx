import React from "react";
import { useSelector } from "react-redux";
import { managePostJobData } from "../../data/manage-job-data";
import ManageJobs from "../../components/dashboard/manage-job-post/ManageJobs";
import { useLocation } from "react-router";
import { useParams } from "react-router";
import Responses from "../../components/dashboard/manage-job-post/Responses";

const ManagePostJob = () => {

  const { sidebarOpen } = useSelector((state) => state.handle);
 const {managePostJobId} = useParams();
 const location = useLocation();

const checkResponse = location.pathname.includes("/responses");



  return (
    <div
      className={`  py-6  rounded-[20px] 
                 
             ${sidebarOpen ? "w-[96%]  " : "w-[86%] "}
           
           `}
    >
      {managePostJobId && checkResponse ? (
        <Responses />
      ) : (
        <ManageJobs jobData={managePostJobData} />
      )}
    </div>
  );
};

export default ManagePostJob;
