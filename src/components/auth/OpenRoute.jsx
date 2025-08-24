import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router";
import {
  useGetJobseekerProfileQuery,
  useGetRecruiterProfileQuery,
} from "../../redux/apis/profileApi";
import Loader from "../common/Loader";
import { setToken } from "../../redux/slices/authSlice";
import { useEffect } from "react";
import toast from "react-hot-toast";

function OpenRoute({ children }) {
  const dispatch = useDispatch();
  const { token, userType } = useSelector((state) => state.auth);

  // fetch profile if logged in
  const {
    data: recruiterProfile,
    isLoading: isLoadingRecruiter,
    isError: isErrorRecruiter,
  } = useGetRecruiterProfileQuery(undefined, {
    skip: userType !== "RECRUITER" || !token,
  });

  const {
    data: jobseekerProfile,
    isLoading: isLoadingJobseeker,
    isError: isErrorJobseeker,
  } = useGetJobseekerProfileQuery(undefined, {
    skip: userType !== "JOBSEEKER" || !token,
  });

  const profileData =
    userType === "RECRUITER"
      ? recruiterProfile?.data
      : jobseekerProfile?.data || {};

  // handle errors
  useEffect(() => {
    if (isErrorRecruiter || isErrorJobseeker) {
      toast.error("Unable to connect. Please login again.", {
        id: "open-route-error",
      });
      localStorage.clear();
      dispatch(setToken(null));
    }
  }, [isErrorRecruiter, isErrorJobseeker, dispatch]);

  if (isLoadingRecruiter || isLoadingJobseeker) {
    return <Loader />;
  }

  // ✅ Redirect based on userType
  if (token && profileData) {
    if (userType === "ADMIN") {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (userType === "JOBSEEKER" || userType === "RECRUITER") {
      return <Navigate to="/home" replace />;
    }
  }

  return children;
}

export default OpenRoute;
