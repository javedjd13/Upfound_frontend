import React from 'react'
import { useSelector } from 'react-redux';
import SingleJobCard from '../../components/jobs/SingleJobCard';
import { useOutletContext } from 'react-router';

const PopularJobs = () => {
  const { filteredJobData } = useOutletContext();
  const { sidebarOpen } = useSelector((state) => state.handle);

  return (
    <div
     className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6 
  ${sidebarOpen ? "w-[96%] pl-4 sm:pl-12" : "w-[95%] sm:w-[88%]"} 
  mx-auto
`}

    >
      {filteredJobData.map((job, idx) => (
        <SingleJobCard key={idx} data={job} />
      ))}
    </div>
  );
}

export default PopularJobs;
