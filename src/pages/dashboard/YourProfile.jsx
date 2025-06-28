import React from "react";
import { useSelector } from "react-redux";
import ManageProfileForm from "../../components/dashboard/your-profile/ManageProfileform";

const YourProfile = () => {
  const { sidebarOpen } = useSelector((state) => state.handle);

  return (
    <div
      className={` 
           
          
          `}
    >
      <ManageProfileForm />
    </div>
  );
};

export default YourProfile;
