import React, { useState } from "react";
import google from "../../assets/icons/google-icon.svg";
import { useNavigate, useLocation } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { useGoogleLogin } from "../../hooks/useGoogleLogin";
import {
  useLazyGetRecruiterProfileQuery,
  useLazyGetJobseekerProfileQuery,
} from "../../redux/apis/profileApi";
import { setNewUser, setUserType } from "../../redux/slices/authSlice";
import Loader from "../common/Loader";

const SignUpForm = () => {
  console.log("SignUpForm rendered");
  const userType = useSelector((state) => state.auth.userType);
  console.log("User Type in SignUpForm:", userType);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const { loginWithGoogle } = useGoogleLogin();

  const [getRecruiterProfile, { isLoading: recruiterLoading }] =
    useLazyGetRecruiterProfileQuery();
  const [getJobseekerProfile, { isLoading: jobseekerLoading }] =
    useLazyGetJobseekerProfileQuery();

  const isLoading = recruiterLoading || jobseekerLoading;

  // ✅ Phone validation
  const validate = () => {
    if (!phone) {
      setError("Phone number is required.");
      return false;
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return false;
    }
    setError("");
    return true;
  };

  // ✅ Google Sign In
  const handleGoogleSignIn = async () => {
    const data = await loginWithGoogle(userType);

    if (data?.alreadyExistuser) {
      dispatch(setNewUser(false));
      try {
        let userProfile;
        if (userType === "RECRUITER") {
          userProfile = await getRecruiterProfile().unwrap();
        } else if (userType === "JOBSEEKER") {
          userProfile = await getJobseekerProfile().unwrap();
        }
        console.log("User Profile:", userProfile);
        if (userProfile?.data) {
          console.log("Profile exists, navigating to community");
          navigate("/home");
        } else {
          navigate("/");
        }
      } catch {
        dispatch(setNewUser(true));
        localStorage.clear();
        navigate("/");
      }
    } else {
      dispatch(setNewUser(true));
      navigate("/create-profile1");
    }
  };

  // ✅ Phone submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    navigate("/verify-phone", { state: phone });
  };

  if (isLoading) return <Loader />;

  return (
    <div className="bg-white w-[464px] rounded-[18px] border border-[#F6F4F3] shadow-[-4px_4px_30px_2px_rgba(155,155,155,0.5)] flex flex-col items-center justify-center px-6 py-8 relative">
      <div className="flex flex-col items-center justify-center w-full">
        {/* Title */}
        <h2 className="text-[34px] font-bold leading-[30px] tracking-[0.01em] text-[#262626] text-center font-urbanist">
          {path === "/signup" ? "Sign up to Upfound" : "Log in to Upfound"}
        </h2>

        {/* Subtitle */}
        <p className="text-[#F24D06] font-semibold text-[20px] text-center mt-2 mb-6 font-avenir">
          Create an account or log in to get started
        </p>

        {/* Google Auth */}
        <div className="flex flex-col gap-4 mb-6">
          <button
            onClick={handleGoogleSignIn}
            className="w-[324px] h-[60px] border border-[#AFAFAF] rounded-[5px] flex items-center justify-center gap-2 hover:scale-105 transition-transform duration-200">
            <img src={google} alt="Google" className="w-[28px] h-[28px]" />
            <span className="text-[20px] font-semibold text-[#444]">
              {path === "/signup"
                ? "Sign up with Google"
                : "Log in with Google"}
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 text-gray-400 text-sm w-full max-w-[324px] my-4">
          <hr className="flex-grow border-gray-300" />
          OR
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Phone Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full max-w-[324px]">
          <label htmlFor="phone-number" className="w-full space-y-1 mb-4">
            <p className="text-[18px] font-medium text-[#262626]">
              Phone Number
            </p>
            <input
              type="text"
              id="phone-number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-[60px] border border-[#AFAFAF] rounded-[7px] px-4 text-[15px] font-medium text-[#454545] leading-[100%] tracking-[0.01em] focus:outline-none"
              required
            />
            {error && <p className="text-red-500">{error}</p>}
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-[330px] h-[50px] bg-[#E3764B] text-white font-semibold text-[20px] leading-[100%] tracking-[0.01em] rounded-[6px] flex items-center justify-center hover:scale-105 transition-transform duration-200">
            {path === "/signup" ? "Create Account" : "Log in to your account"}
          </button>

          {/* Terms */}
          <p className="text-center mt-4 text-[18px] font-medium leading-[23px] tracking-[0.02em] text-[#333333]">
            By clicking on Create Account you agree to our{" "}
            <span
              onClick={() => navigate("/terms-conditions")}
              className="text-[#E3764B] underline cursor-pointer">
              Terms and Conditions
            </span>
          </p>
        </form>

        {/* Bottom Links */}
        <div className="text-center mt-6 text-[16px] font-semibold leading-[100%] tracking-[0.01em] text-[#262626] font-urbanist">
          {path === "/signup"
            ? "Already have an account? "
            : "Don't have an account? "}
          <span
            onClick={() => navigate(path === "/signup" ? "/login" : "/signup")}
            className="underline cursor-pointer">
            {path === "/signup" ? "Log in" : "Sign up"}
          </span>
        </div>

        {/* Switch User Type */}
        {(path === "/signup" || path === "/login") && (
          <div className="text-center mt-3 text-[14px] font-semibold leading-[100%] tracking-[0.01em] text-[#262626] font-urbanist">
            {userType === "JOBSEEKER" ? (
              <p>
                Are you a Recruiter?{" "}
                <span
                  onClick={() => {
                    navigate("/signup");
                    dispatch(setUserType("RECRUITER"));
                  }}
                  className="text-[#E3764B] underline cursor-pointer">
                  Sign up.
                </span>
              </p>
            ) : (
              <p>
                Are you a Jobseeker?{" "}
                <span
                  onClick={() => {
                    navigate("/signup");
                    dispatch(setUserType("JOBSEEKER"));
                  }}
                  className="text-[#E3764B] underline cursor-pointer">
                  Sign up.
                </span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUpForm;