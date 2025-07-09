import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
// import {toast} from "react-hot-toast"
import { useGetRecruiterProfileQuery } from "../../redux/apis/profileApi";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);
  const userType = useSelector((state) => state.auth.userType);

  const { data: recruiterProfile, isLoading: recruiterLoading } =
    useGetRecruiterProfileQuery();

  // const { data: jobseekerProfile , isLoading: jobseekerLoading } = useGetJobseekerProfileQuery();

  // const profileData =
  //   userType === "RECRUITER" ? recruiterProfile?.data : jobseekerProfile?.data;

  //only for recuriter to check the flow , later on remove it
  const profileData = recruiterProfile?.data;
  // const isLoading = recruiterLoading || jobseekerLoading
  const isLoading = recruiterLoading;

  if (isLoading) {
    return <Loader />;
  }

  // If token is present, allow access
  if (token && profileData) {
   
    return <Outlet />;
  } else if (token && !profileData) {
   
    return <Navigate to="/create-profile1" />;
  }

  // If not authenticated, redirect to signup
  return <Navigate to="/" />;
};

export default PrivateRoute;
