import React from "react";
import google from "../../assets/icons/google-icon.svg";

const FormContainer = ({name , title , subtitle , googleBtn , googleBtnFunc , fields , btn1Text , btn1Func , btn2Text , btn2Func , desc1Text , desc1LinkText , desc1Link , desc2Text , desc2LinkText , desc2Link}) => {
  // const fields = [
  //   {
  //     label: "Phone Number",
  //     name: "email",
  //     type: "text",
  //     // value: "formData.email",
  //     onChange: "handleChange",
  //     required: true,
  //   },
  // ];

  // const btn1Text = "Create Account";
  // const btn2Text = "";
  // // const btn3Text = "";
  // const name = "signup";
  // const desc1Text = "hello";
  // const desc1LinkText = "Hello , how";
  // const desc2Text = "hello";
  // const desc2LinkText = "Hello , how";

  return (
    <div className="w-full max-h-screen h-screen border-2 border-red-300 flex items-center justify-center">
      {/* --------- main box ----- */}

      <div className="border-[0.5px] border-white-200  w-[464px] shadow-lg shadow-shadow-shade-100 rounded-[18px] bg-white-100 px-10 py-14 flex flex-col items-center  gap-y-8 ">
        {/* ----- title and subtitle ------ */}

        <div className="flex flex-col gap-y-3 items-center text-center ">
          <h1 className="text-[34px] font-bold leading-[30px]">
            {title}
          </h1>

          <h2 className="text-lg text-orange-200 font-semibold">
            Create an account or log in to get started
          </h2>
        </div>

        {/* ----- for signup page ------ */}

        {/* ------ sign up with google ---- */}

        <div className="flex items-center justify-center">
          <button
            onClick={() => {}}
            className="flex gap-x-2 items-center bg-white-300 border border-white-400 py-2 px-6 rounded-[5px] hover:scale-105 transition-all duration-300"
          >
            <img src={google} alt="google icon" className="w-[28px] h-[28px]" />
            <span>Sign in with Google</span>
          </button>
        </div>

        {/* ----- for signup ---------- */}

        <div className="flex gap-x-4 items-center justify-center  w-full">
          <div className="w-[38%] bg-lightgray-100 h-[1px]"></div>

          <span className="text-sm text-lightgray-100 font-normal">OR</span>

          <div className="w-[38%] bg-lightgray-100 h-[1px]"></div>
        </div>

        {/* -------- all input fileds ----------- */}
        {/* ----- jitni bhi field present hai (fields)----- */}

        <div className="flex flex-col gap-y-3  w-full">
          {fields.map((field, idx) => {
            return (
              <label htmlFor={field.name} className="flex flex-col gap-y-1">
                <p className="label-text">{field.label}</p>

                <input
                  type={field.type}
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  className="w-full border rounded py-2 px-3"
                  placeholder={field.placeholder || ""}
                  required={field.required}
                />
              </label>
            );
          })}
        </div>

        {/* ---- bottom btn/text----- */}

        <div className="flex flex-col gap-y-3 ">
          {/* --------- btns ----------- */}

          <div
            className={`flex items-center w-full
          ${btn2Text ? "justify-between " : "justify-center "}
          ${name === "profile" ? "mt-12" : "mt-2"}
            `}
          >
            <button
              className={`  flex items-center justify-center hover:scale-105 transition-all duration-300 px-12 py-2
                ${btn2Text ? "w-max" : "w-full"}
                ${btn1Text.toLowerCase() === "skip" ? "skip-btn" : "orange-btn"}
                `}
            >
              Create Account
            </button>

            {btn2Text && (
              <button
                className={`orange-btn  flex items-center justify-center hover:scale-105 transition-all duration-300 px-12 py-2 w-max
                 
                  `}
              >
                Next
              </button>
            )}
          </div>

          {/* -------- lower desc lines ----- */}

          {desc1Text && (
            <p className="text-center text-lg font-normal leading-[23px]">
              By clicking on Create Account you agree to our{" "}
              <span className="text-orange-100 font-semibold cursor-pointer">
                Terms and Conditions
              </span>
            </p>
          )}
        </div>

        {/* ------ desc2 ---- */}

        {desc2Text && (
          <p className="text-center text-base font-semibold  leading-[23px]">
            Already have an account?{" "}
            <span className="underline cursor-pointer">Log in.</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default FormContainer;
