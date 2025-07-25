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

  const info = recruiterProfile || jobseekerProfile;
  const profileData =
    userType === "RECRUITER" ? recruiterProfile?.data : jobseekerProfile?.data;

  console.log("profile data : ", profileData);

  const isLoading = isLoadingRecruiter || isLoadingJobseeker;
  if (isLoading) return <Loader />;

  if (!info.success) {
    return <Navigate to="/" />;
  }
 

  if (!token) return <Navigate to="/" />;

  if (!profileData?.location) return children;

  return <Navigate to="/community" />;
}

export default ProfileRoute;
