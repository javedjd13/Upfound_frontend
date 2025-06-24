import React, { useState } from "react";
import { useNavigate } from "react-router";

const CreateProfile1Form = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    location: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    let errs = {};
    if (!formData.name) errs.name = "Name required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      errs.email = "Valid email required";
    if (!formData.location) errs.location = "Location required";
    if (!formData.phoneNumber) {
      errs.phoneNumber = "Phone Number required";
    }
    // This checks for 10 digit phone numbers only
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      errs.phoneNumber = "Please enter a valid 10-digit phone number.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
   console.log("Inside submit function")
    if (!validate()) return;

     navigate("/create-profile2", { state: formData });
     
  };

  return (
    <div className="w-full flex flex-col items-center  gap-y-8">
      <div className="flex flex-col gap-y-3 items-center text-center ">
        <h1 className="text-[34px] font-bold leading-[30px]">
          Profile Information
        </h1>

        <h2 className="text-lg text-orange-200 font-semibold">
          Help us get to know you better
        </h2>
      </div>

      {/* -------- all input fileds ----------- */}

      <form onSubmit={handleSubmit} className="flex flex-col gap-y-2  w-full">
        {/* ------- name ----- */}
        <label htmlFor="name">
          <p className="label-text">Name*</p>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            className=" form-input w-full border border-white-400 rounded py-2 px-3"
            required
          />

          {errors.name && <p className="text-red-500">{errors.name}</p>}
        </label>

        {/* ------ phone number ------ */}

        <label htmlFor="phone-number">
          <p className="label-text">Phone Number*</p>
          <input
            type="tel"
            name="phoneNumber"
            id="phone-number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="form-input w-full border border-white-400rounded py-2 px-3"
            required
          />

          {errors.phoneNumber && (
            <p className="text-red-500">{errors.phoneNumber}</p>
          )}
        </label>

        {/* ------ email id ------ */}

        <label htmlFor="email-id">
          <p className="label-text">Email ID*</p>
          <input
            type="email"
            name="email"
            id="email-id"
            value={formData.email}
            onChange={handleChange}
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            required
          />

          {errors.email && <p className="text-red-500">{errors.email}</p>}
        </label>

        {/* ------ location ------ */}

        <label htmlFor="location">
          <p className="label-text">Location*</p>
          <input
            type="text"
            name="location"
            id="location"
            value={formData.location}
            onChange={handleChange}
            className="form-input w-full border border-white-400 rounded py-2 px-3"
            required
          />

          {errors.location && <p className="text-red-500">{errors.location}</p>}
        </label>

        {/* --------- btns ----------- */}

        <div className={`flex items-center w-full justify-center mt-8`}>
          <button
            type="submit"
            className={` cta-btn text-xl flex items-center justify-center  px-12 py-2 w-full `}
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProfile1Form;
