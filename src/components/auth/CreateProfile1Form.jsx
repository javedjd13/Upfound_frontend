import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { signout } from "../../redux/slices/authSlice";
import { setCreateFormData } from "../../redux/slices/handleSlice";

const CreateProfile1Form = () => {
  console.log("CreateProfile1Form rendered");
  const userType = useSelector((state) => state.auth.userType);

  // const newUser = useSelector((state) => state.auth.newUser);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
  dispatch(setCreateFormData(data));

  if (userType === "ADMIN") {
    navigate("/admin/dashboard");
  } else {
    navigate("/create-profile2");
  }
};


  return (
    <div className="w-full flex flex-col items-center gap-y-8  border-[0.5px] border-white-200 md:px-14 px-8 py-14 shadow-xl shadow-shadow-shade-100 rounded-[18px]">
      {/* <button
        className="cta-btn"
        onClick={() => {
          console.log("Logout mei");
          dispatch(signout());
          navigate("/");
        }}
      >
        Logout
      </button> */}
      <div className="flex flex-col gap-y-3 items-center text-center">
        <h1 className="text-[34px] font-bold leading-[30px]">
          Profile Information
        </h1>
        <h2 className="text-lg text-orange-200 font-semibold">
          Help us get to know you better
        </h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-y-2 w-full">
        {/* Name */}
        <label htmlFor="name">
          <p className="label-text">Name*</p>
          <input
            type="text"
            id="name"
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            {...register("name", { required: "Name required" })}
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </label>

        {/* Phone Number */}
        <label htmlFor="phone-number">
          <p className="label-text">Phone Number*</p>
          <input
            type="tel"
            id="phone-number"
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            {...register("phoneNumber", {
              required: "Phone Number required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Please enter a valid 10-digit phone number",
              },
            })}
          />
          {errors.phoneNumber && (
            <p className="text-red-500">{errors.phoneNumber.message}</p>
          )}
        </label>

        {/* Email */}
        <label htmlFor="email-id">
          <p className="label-text">Email ID*</p>
          <input
            type="email"
            id="email-id"
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            {...register("emailId", {
              required: "Email required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Valid email required",
              },
            })}
          />
          {errors.emailId && (
            <p className="text-red-500">{errors.emailId.message}</p>
          )}
        </label>

        {/* Company Name */}
        {userType === "RECRUITER" && (
          <label htmlFor="companyName">
            <p className="label-text">Company Name*</p>
            <input
              type="text"
              id="companyName"
              className="form-input w-full border border-white-400 rounded py-2 px-3"
              {...register("companyName", {
                required: "Company name required",
              })}
            />
            {errors.companyName && (
              <p className="text-red-500">{errors.companyName.message}</p>
            )}
          </label>
        )}

        {/* your role */}
        {userType === "RECRUITER" && (
          <label htmlFor="role">
            <p className="label-text">Designation*</p>
            <input
              type="text"
              id="role"
              className="form-input w-full border border-white-400 rounded py-2 px-3"
              {...register("designation", {
                required: "Role is required",
              })}
            />
            {errors.designation && (
              <p className="text-red-500">{errors.designation.message}</p>
            )}
          </label>
        )}

        {/* Location */}
        <label htmlFor="location">
          <p className="label-text">Location*</p>
          <input
            type="text"
            id="location"
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            {...register("location", { required: "Location required" })}
          />
          {errors.location && (
            <p className="text-red-500">{errors.location.message}</p>
          )}
        </label>

        {/* Submit Button */}
        <div className="flex items-center w-full justify-center mt-8">
          <button
            type="submit"
            className="cta-btn text-xl flex items-center justify-center px-12 py-2 w-full">
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProfile1Form;
