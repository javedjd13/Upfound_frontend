import React from "react";
import { useSelector } from "react-redux";
// import { useOutletContext } from "react-router";
import { startupData } from "../../data/startup-data";
import StartupJobCard from "../../components/jobs/StartupJobCard";


const Startups = () => {

        const { sidebarOpen } = useSelector((state) => state.handle);

    //here we call api for startups data or if possible we can send it from parent component in outlet context


    return (
      <div
        className={` grid grid-cols-2 gap-x-8 gap-y-6 
                
            ${sidebarOpen ? "w-[96%] pl-14" : "w-[88%] "}
          
          `}
      >
        {startupData.map((startup) => (
          <StartupJobCard key={startup.id} data={startup} />
        ))}
      </div>
    );
    }

export default Startups;
