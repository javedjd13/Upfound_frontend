import React from 'react'
import { useSelector } from 'react-redux';

const CandidateDatabase = () => {

    const { sidebarOpen } = useSelector((state) => state.handle);


    return (
      <div
        className={` border-2 border-red-400 
    
         
         `}
      >
        {/* here we call form comp */}
      </div>
    );
}

export default CandidateDatabase