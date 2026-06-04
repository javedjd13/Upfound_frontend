import React from 'react'
import { useSelector } from "react-redux";
import TeamDetailsForm from '../../components/dashboard/team-details/TeamDetailsForm';

const TeamDetails = () => {

    const { sidebarOpen } = useSelector((state) => state.handle);
    
    return (
      <div
        className={` 
      
           `}
      >

        <TeamDetailsForm/>
      </div>
    );
}

export default TeamDetails