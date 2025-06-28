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
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8  container-shadow ">
      {managePostJobId && checkResponse ? (
        <Responses />
      ) : (
        <ManageJobs jobData={managePostJobData} />
      )}
    </div>
  );
};

export default ManagePostJob;
