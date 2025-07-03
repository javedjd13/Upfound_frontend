import React, { useState } from "react";
import google from "../../assets/icons/google-icon.svg";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router";
import { useGoogleLogin } from "../../hooks/useGoogleLogin";
import { setNewUser } from "../../redux/slices/authSlice";

const SignUpForm = () => {
  // ✅ Redux State
  const userType = useSelector((state) => state.auth.userType);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const { loginWithGoogle } = useGoogleLogin();

  const location = useLocation();
  const path = location.pathname;

  // ✅ Phone Number Validation Function
  const validate = () => {
    if (!phone) {
      setError("Phone number is required.");
      return false;
    }

    // This checks for 10 digit phone numbers only
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return false;
    }

    setError("");
    return true;
  };

  // const allowedRoles = ["JOBSEEKER", "RECRUITER", "ADMIN"];

  //Signup with google
  const handleGoogleSignIn = async () => {
    const data = await loginWithGoogle(userType);

    if (data.alreadyExistUser) {
      setNewUser(false);
      navigate("/community");
    } else {
      setNewUser(true);
      navigate("/create-profile1");
    }

    // console.log("data in frontend: ", data);
  };

  // ✅ Submit Handler - for signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submit function mei ");
    if (!validate()) return;

    console.log("Phone number: ", phone);

    // sending data to backend logic here -----

    navigate("/verify-phone", { state: phone });
  };

  return (
    <div className="w-full flex flex-col items-center  gap-y-8">
      {/* ----- title and subtitle ------ */}

      <div className="flex flex-col gap-y-3 items-center text-center ">
        <h1 className="text-[34px] font-bold leading-[42px]">
          {path === "/signup" ? " Sign up to Upfound" : " Log in to Upfound"}
        </h1>

        <h2 className="text-lg text-orange-200 font-semibold">
          Create an account or log in to get started
        </h2>
      </div>

      {/* ------ sign up with google ---- */}

      <div className="flex items-center justify-center">
        <button
          onClick={handleGoogleSignIn}
          className="flex gap-x-3 items-center bg-white-300 border border-white-400 py-2 px-6 rounded-[5px] hover:scale-105 transition-all duration-300"
        >
          <img src={google} alt="google icon" className="w-[28px] h-[28px]" />
          <span className="text-xl font-semibold">
            {path === "/signup" ? "Sign up with Google" : "Log in with Google"}
          </span>
        </button>
      </div>

      {/* ----- OR division ---------- */}

      <div className="flex gap-x-4 items-center justify-center  w-full">
        <div className="w-[38%] bg-lightgray-100 h-[1px]"></div>

        <span className="text-sm text-lightgray-100 font-normal">OR</span>

        <div className="w-[38%] bg-lightgray-100 h-[1px]"></div>
      </div>

      {/* --------- form fields and btn ------- */}

      <form onSubmit={handleSubmit} className="flex flex-col gap-y-6  w-full">
        <label htmlFor="phone-number">
          <p className="label-text">Phone Number</p>
          <input
            type="text"
            name="phone number"
            id="phone-number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="form-input w-full border rounded py-2 px-3"
            required
          />

          {error && <p className="text-red-500">{error}</p>}
        </label>

        {/* ---- bottom btn/text----- */}

        <div className="flex flex-col gap-y-3 w-full ">
          {/* --------- submit btn ----------- */}

          <div className={`flex items-center w-full justify-center mt-2`}>
            <button
              type="submit"
              className={` cta-btn text-xl flex items-center justify-center  px-12 py-2 w-full `}
            >
              {path === "/signup" ? "Create Account" : "Log in to your account"}
            </button>
          </div>

          {/* -------- lower desc lines ----- */}

          <p className="text-center text-lg font-normal leading-[23px]">
            By clicking on Create Account you agree to our{" "}
            <span
              onClick={() => navigate("/terms-conditions")}
              className="text-orange-100 font-semibold cursor-pointer"
            >
              Terms and Conditions
            </span>
          </p>
        </div>
      </form>

      {/* ------ desc2 ---- */}

      <p className="text-center text-base font-semibold  leading-[23px]">
        {path === "/signup"
          ? "Already have an account? "
          : "Don't have an account? "}

        <span
          onClick={() => {
            if (path === "/signup") {
              navigate("/login");
            } else {
              navigate("/signup");
            }
          }}
          className="underline cursor-pointer"
        >
          {path === "/signup" ? "Log in" : "Sign up"}
        </span>
      </p>
    </div>
  );
};

export default SignUpForm;
