import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router";
import {
  useGetJobseekerProfileQuery,
  useGetRecruiterProfileQuery,
} from "../../redux/apis/profileApi";
import Loader from "../common/Loader";
import toast from "react-hot-toast";
import { setToken } from "../../redux/slices/authSlice";

import { useEffect } from "react";

function ProfileRoute({ children }) {
  console.log("i am in ProfileRoute");
  const dispatch = useDispatch();
  const { token, userType } = useSelector((state) => state.auth);

  const {
    data: recruiterProfile,
    isLoading: isLoadingRecruiter,
    isError: isErrorRecruiter,
    error: recruiterError,
  } = useGetRecruiterProfileQuery(undefined, {
    skip: userType !== "RECRUITER" || !token,
  });

  const {
    data: jobseekerProfile,
    isLoading: isLoadingJobseeker,
    isError: isErrorJobseeker,
    error: jobseekerError,
  } = useGetJobseekerProfileQuery(undefined, {
    skip: userType !== "JOBSEEKER" || !token,
  });

  const profileData =
    userType === "RECRUITER"
      ? recruiterProfile?.data
      : jobseekerProfile?.data || {};

  // ✅ show toast only once when error occurs
  useEffect(() => {
    if (isErrorRecruiter || isErrorJobseeker) {
      toast.error("Unable to connect to server. Please try again later.", {
        id: "server-error", // unique id prevents duplicates
      });
      localStorage.clear();
      dispatch(setToken(null));
    }
  }, [
    isErrorRecruiter,
    isErrorJobseeker,
    recruiterError,
    jobseekerError,
    dispatch,
  ]);

  if (isLoadingRecruiter || isLoadingJobseeker) {
    return <Loader />;
  }

  if (isErrorRecruiter || isErrorJobseeker) {
    console.error("Backend error:", recruiterError || jobseekerError);
    return <Navigate to={"/signup"} />;
  }

  if (
    profileData?.message === "User not found. Please log in again." ||
    profileData?.message === "Recruiter profile not found"
  ) {
    localStorage.clear();
    dispatch(setToken(null));
    toast.error("Token expired, Please login again.", { id: "token-expired" });
    return <Navigate to={"/signup"} />;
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
