import React, { useState } from "react";
import google from "../../assets/icons/google-icon.svg";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router";
import { useGoogleLogin } from "../../hooks/useGoogleLogin";
import {
  useLazyGetRecruiterProfileQuery,
  useLazyGetJobseekerProfileQuery,
} from "../../redux/apis/profileApi";
import { setNewUser } from "../../redux/slices/authSlice";

import Loader from "../common/Loader";

const SignUpForm = () => {
  const userType = useSelector((state) => state.auth.userType);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const { loginWithGoogle } = useGoogleLogin();

  const [getRecruiterProfile, { isLoading: recruiterLoading }] =
    useLazyGetRecruiterProfileQuery();
  const [getJobseekerProfile, { isLoading: jobseekerLoading }] =
    useLazyGetJobseekerProfileQuery();

  const location = useLocation();
  const path = location.pathname;

  const isLoading = recruiterLoading || jobseekerLoading;

  // ✅ Phone Number Validation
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

  //  Google Sign Up
  const handleGoogleSignIn = async () => {
    console.log("userType : ", userType);
    const data = await loginWithGoogle(userType);
    // console.log("data.existSuer: ", data);
    if (data?.alreadyExistuser) {
      console.log("data.existSuer: ", data?.alreadyExistuser);
      dispatch(setNewUser(false));
      try {
        let userProfile;
        if (userType === "RECRUITER") {
          userProfile = await getRecruiterProfile().unwrap();
        } else if (userType === "JOBSEEKER") {
          userProfile = await getJobseekerProfile().unwrap();
        }

        if (userProfile?.data) {
          navigate("/community");
        } else {
          navigate("/create-profile1");
        }
      } catch (err) {
        // console.log("No profile found, redirecting to create profile...");
        dispatch(setNewUser(true));
        localStorage.clear();
        navigate("/");
      }
    } else {
      // console.log("comes in login else part , not exist user")
      dispatch(setNewUser(true));
      navigate("/create-profile1");
    }
  };

  //  Handle Phone Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Phone number:", phone);
    navigate("/verify-phone", { state: phone });
  };

  //  Show Loader
  if (isLoading) return <Loader />;

  return (
    <div className="w-full flex flex-col items-center gap-y-8  border-[0.5px] border-white-200 md:px-14 px-6 py-14 shadow-xl shadow-shadow-shade-100 rounded-[18px]">
      {/* ----- Title & Subtitle ------ */}
      <div className="flex flex-col gap-y-3 items-center text-center">
        <h1 className="md:text-[34px] text-xl font-bold leading-[42px]">
          {path === "/signup" ? "Sign up to Upfound" : "Log in to Upfound"}
        </h1>
        <h2 className="md:text-lg text-sm text-orange-200 font-semibold">
          Create an account or log in to get started
        </h2>
      </div>

      {/* ------ Sign up with Google ---- */}
      <div className="flex items-center justify-center">
        <button
          onClick={handleGoogleSignIn}
          className="flex gap-x-3 items-center bg-white-300 border border-white-400 py-2 md:px-6 px-3 rounded-[5px] hover:scale-105 transition-all duration-300">
          <img src={google} alt="google icon" className="w-[28px] h-[28px]" />
          <span className="md:text-xl text-[.9375rem] font-semibold">
            {path === "/signup" ? "Sign up with Google" : "Log in with Google"}
          </span>
        </button>
      </div>

      {/* ----- OR divider ---------- */}
      <div className="flex gap-x-4 items-center justify-center w-full">
        <div className="w-[38%] bg-lightgray-100 h-[1px]" />
        <span className="text-sm text-lightgray-100 font-normal">OR</span>
        <div className="w-[38%] bg-lightgray-100 h-[1px]" />
      </div>

      {/* --------- Phone Form ------- */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-y-6 w-full">
        <label htmlFor="phone-number">
          <p className="label-text">Phone Number</p>
          <input
            type="text"
            id="phone-number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="form-input w-full border rounded py-2 px-3"
            required
          />
          {error && <p className="text-red-500">{error}</p>}
        </label>

        {/* ---- Submit Button ----- */}
        <div className="flex flex-col gap-y-3 w-full">
          <div className="flex items-center w-full justify-center mt-2">
            <button
              type="submit"
              className="cta-btn md:text-xl text-lg flex items-center justify-center md:px-12 px-4 py-2 w-full">
              {path === "/signup" ? "Create Account" : "Log in to your account"}
            </button>
          </div>

          <p className="text-center md:text-lg text-sm font-normal leading-[23px]">
            By clicking on Create Account you agree to our{" "}
            <span
              onClick={() => navigate("/terms-conditions")}
              className="text-orange-100 font-semibold cursor-pointer">
              Terms and Conditions
            </span>
          </p>
        </div>
      </form>

      {/* ------ Alternate auth nav ---- */}
      <p className="text-center text-base font-semibold leading-[23px]">
        {path === "/signup"
          ? "Already have an account? "
          : "Don't have an account? "}
        <span
          onClick={() => navigate(path === "/signup" ? "/login" : "/signup")}
          className="underline cursor-pointer">
          {path === "/signup" ? "Log in" : "Sign up"}
        </span>
      </p>
    </div>
  );
};

export default SignUpForm;
