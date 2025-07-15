import React from "react";
import { useSelector } from "react-redux";
// import { useOutletContext } from "react-router";
// import { startupData } from "../../data/startup-data";
import StartupJobCard from "../../components/jobs/StartupJobCard";
import { useOutletContext } from "react-router";


const Startups = () => {

        const { sidebarOpen } = useSelector((state) => state.handle);
          const { filteredJobData} = useOutletContext();


// console.log("filterde Data in startups : ", filteredJobData);

    return (
      <div
        className={` grid grid-cols-2 gap-x-10 gap-y-6 
                
            ${sidebarOpen ? "w-[96%] pl-14" : "w-[88%] "}
          
          `}
      >
        {filteredJobData.map((startup , idx) => (
          <StartupJobCard key={ idx} data={startup} />
        ))}
      </div>
    );
    }

export default Startups;
