import React from 'react'
import { useSelector } from 'react-redux';

import SingleJobCard from '../../components/jobs/SingleJobCard';
import { useOutletContext } from 'react-router';

const PopularJobs = () => {

  const { filteredJobData } = useOutletContext();
      const { sidebarOpen } = useSelector((state) => state.handle);

// console.log("filterde Data in popular : ", filteredJobData);

  return (
    <div
      className={` grid grid-cols-2 gap-x-8 gap-y-6 
            
        ${sidebarOpen ? "w-[96%]  pl-12" : "w-[88%] "}
      
      `}
    >
      {filteredJobData.map((job, idx) => (
        <SingleJobCard key={idx} data={job} />
      ))}
    </div>
  );
}

export default PopularJobs