import React, { useState } from "react";
import { useLocation } from "react-router";
import OTPInput from "react-otp-input";
import { useNavigate } from "react-router";


const OtpForm = () => {
  const location = useLocation();
  const phoneNumber = location.state;
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");


  //function for verification
  const verifyPhoneNumber = () => {
    if(!otp) return;
    console.log("OTP: ", otp);

    //Here first we will verify the otp with backend
    //If otp is verified then we will navigate to create profile page after checking user is first time or not
    //If user is first time then we will navigate to create profile page else we will navigate to community page
    //For now we will just navigate to create profile page
    navigate("/create-profile1");

  }

  const resendOtp = ()=> {

  }
  return (
    <div className="w-full flex flex-col items-center  gap-y-8  border-[0.5px] border-white-200 px-14 py-14 shadow-xl shadow-shadow-shade-100 rounded-[18px]">
      {/* ----- title and subtitle ------ */}

      <div className="flex flex-col gap-y-6 items-center text-center ">
        <h1 className="text-[34px] font-bold leading-[42px] px-8 text-black-200">
          Check your email for a code
        </h1>

        <h2 className="text-lg  font-normal leading-[24px] text-black-400">
          We have sent a 6 character code to <br />{" "}
          <span className="font-semibold"> +91-{phoneNumber}</span>
        </h2>
      </div>

      {/* ------ for otp inputs ---- */}

      <div>
        <OTPInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderInput={(props) => (
            <input
              {...props}
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              className="w-[40px] lg:w-[60px] bg-white-100 rounded-[0.5rem] text-richblack-5 text-lg aspect-square text-center outline-none focus:outline-2
                                            focus:outline-white-500 border border-gray-400"
            />
          )}
          containerStyle={{
            justifyContent: "space-between ",
            gap: "0 10px",
          }}
        />
      </div>

      {/* ---- bottom btn/text----- */}

      <div className="flex flex-col gap-y-4 w-full ">
        {/* --------- submit btn ----------- */}

        <div className={`flex items-center w-full justify-center mt-2`}>
          <button
            onClick={verifyPhoneNumber}
            className={` cta-btn text-xl flex items-center justify-center px-12 py-2 w-full `}
          >
            Sign In
          </button>
        </div>

        {/* -------- lower desc lines ----- */}

        <p className="text-center text-lg font-normal leading-[23px]">
          Can’t find your code? Check your spam folder or{" "}
          <span
            onClick={() => resendOtp}
            className="text-orange-100 font-semibold cursor-pointer"
          >
            Send Again
          </span>
        </p>
      </div>
    </div>
  );
};

export default OtpForm;
