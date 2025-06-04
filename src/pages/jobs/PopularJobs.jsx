import React from 'react'
import { useSelector } from 'react-redux';

import SingleJobCard from '../../components/jobs/SingleJobCard';
import { useOutletContext } from 'react-router';

const PopularJobs = () => {

  const { filteredJobs, startupData } = useOutletContext();
      const { sidebarOpen } = useSelector((state) => state.handle);

      


  return (
    <div
      className={` grid grid-cols-2 gap-x-8 gap-y-6 
            
        ${sidebarOpen ? "w-[96%]  " : "w-[88%] "}
      
      `}
    >
      {filteredJobs.map((job) => (
        <SingleJobCard key={job.id} data={job} startupData={startupData}/>
      ))}
    </div>
  );
}

export default PopularJobs