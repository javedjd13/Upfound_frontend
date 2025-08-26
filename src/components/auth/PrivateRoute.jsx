import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
// import {toast} from "react-hot-toast"
import { useGetRecruiterProfileQuery } from "../../redux/apis/profileApi";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import { useGetAdminProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);
  const userType = useSelector((state) => state.auth.userType);

  const { data: recruiterProfile, isLoading: recruiterLoading } =
    useGetRecruiterProfileQuery(undefined, {
      skip: userType !== "RECRUITER",
    });

  const { data: jobseekerProfile, isLoading: jobseekerLoading } =
    useGetJobseekerProfileQuery(undefined, {
      skip: userType !== "JOBSEEKER",
    });

  const { data: AdminProfile, isLoading: adminLoading } =
    useGetAdminProfileQuery(undefined, {
      skip: userType !== "ADMIN",
    });

  const profileData =
    userType === "RECRUITER"
      ? recruiterProfile?.data
      : userType === "JOBSEEKER"
      ? jobseekerProfile?.data
      : userType === "ADMIN"
      ? AdminProfile?.data
      : null;
console.log(profileData, "profile data in private route");

  const isLoading = recruiterLoading || jobseekerLoading || adminLoading;

  if (isLoading) {
    return <Loader />;
  }

  // If token is present, allow access
  // if (token && profileData?.location) {
  //   return <Outlet />;
  // } else if (token && !profileData?.location) {
  //   // If token is present but profile is incomplete, redirect to profile creation
  //   //  console.log("token hai")
  //   return <Navigate to="/create-profile1" />;
  // }
  if (token && profileData?.profile.data?.email) {
    return <Outlet />;
  } else if (token && !profileData?.email) {
    // If token is present but profile is incomplete, redirect to profile creation
    //  console.log("token hai")
    return <Navigate to="/create-profile1" />;
  }

  // If not authenticated, redirect to signup
  return <Navigate to="/" />;
};

export default PrivateRoute;
