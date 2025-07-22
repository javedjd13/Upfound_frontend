// This will prevent authenticated users from accessing this route

import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import { useGetRecruiterProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

function ProfileRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  const userType = useSelector((state) => state.auth.userType);

  const { data: recruiterProfile, isLoading: isLoadingRecruiter } =
    useGetRecruiterProfileQuery(undefined, {
      skip: userType !== "RECRUITER" || !token,
    });
  const { data: jobseekerProfile, isLoading: isLoadingJobseeker } =
    useGetJobseekerProfileQuery(undefined, {
      skip: userType !== "JOBSEEKER" || !token,
    });

  const profileData =
    userType === "RECRUITER" ? recruiterProfile?.data : jobseekerProfile?.data;



  const isLoading = isLoadingRecruiter || isLoadingJobseeker;

  if (isLoading) {
    return <Loader />;
  }

  if (token && !profileData?.location) {
    return children;
  } else if (token && profileData) {
    return <Navigate to={"/community"} />;
  } else {
    return <Navigate to={"/"} />;
  }
}

export default ProfileRoute;
