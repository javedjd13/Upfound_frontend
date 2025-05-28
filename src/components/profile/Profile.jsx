import React, { useState } from "react";
import { useForm } from "react-hook-form";
// import { IoLocation } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";

const Profile = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [desiredRole, setDesiredRole] = useState([]);
  const [skills, setSkills] = useState([]);

  const currentYear = new Date().getFullYear();
  const startYear = 1980;
  const endYear = currentYear + 5;

  const experienceYear = [
    {
      label: "fresher",
      value: "fresher",
    },
    {
      label: "6 Months",
      value: "6 Months",
    },
    {
      label: "1 year",
      value: "1 year",
    },
    {
      label: "2 years",
      value: "2 years",
    },
    {
      label: "3 year",
      value: "3 year",
    },
    {
      label: "4 year",
      value: "4 year",
    },
    {
      label: "5 year",
      value: "5 year",
    },
  ];

  const handleKeyDown = (e, state, setter) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault();

      if (!state.includes(e.target.value.trim())) {
        setter([...state, e.target.value.trim()]);
        e.target.value = "";
      }
    }
  };

  const removeTag = (tag, state, setter) => {
    setter(state.filter((item) => item !== tag));
  };

  return (
    <form className="flex gap-x-7">
      {/* ---- bio / left side---- */}
      <div className="">
        <div className="flex flex-col gap-y-1 ">
          <label htmlFor="bio" className="profile-label">
            Your Bio{" "}
          </label>

          <textarea
            id="bio"
            className="profile-input h-[260px]"
            placeholder="Write a brief summary about yourself"
            {...register("bio", { required: "Bio is required" })}
          />
          {errors.bio && (
            <span className="text-red-500 text-[12px]">{errors.bio}</span>
          )}
        </div>
      </div>

      {/* ------ all input fields / right side ----- */}

      <div className="flex flex-col gap-y-3 w-full">
        {/* ----- first column----- */}

        <div className="flex gap-x-2 justify-between items-center">
          {/* ---- first name --- */}

          <div className="flex flex-col gap-y-1 w-[22%]">
            <label htmlFor="firstName" className="profile-label">
              {" "}
              First Name{" "}
            </label>

            <input
              type="text"
              id="firstName"
              className="profile-input font-sans"
              {...register("firstName", { required: "First Name is required" })}
            />
            {errors.firstName && (
              <span className="text-red-500 text-[12px]">
                {errors.firstName.message}
              </span>
            )}
          </div>

          {/* ---- last name --- */}

          <div className="flex flex-col gap-y-1 w-[22%]">
            <label htmlFor="lastName" className="profile-label">
              {" "}
              Last Name{" "}
            </label>

            <input
              type="text"
              id="lastName"
              className="profile-input font-sans"
              {...register("lastName", { required: "Last Name is required" })}
            />
            {errors.lastName && (
              <span className="text-red-500 text-[12px]">
                {errors.lastName.message}
              </span>
            )}
          </div>

          {/* ---- age--- */}

          <div className="flex flex-col gap-y-1 w-[12%]">
            <label htmlFor="age" className="profile-label">
              Age
            </label>

            <select
              {...register("age", { required: "Age is required" })}
              className="profile-input font-sans"
              defaultValue=""
            >
              <option value="" disabled>
                Select age
              </option>
              {Array.from({ length: 46 }, (_, i) => {
                const age = i + 15;
                return (
                  <option key={age} value={age}>
                    {age}
                  </option>
                );
              })}
            </select>
            {errors.age && (
              <p className="text-red-500 text-sm">{errors.age.message}</p>
            )}
          </div>

          {/* ---- location --- */}

          <div className="flex flex-col gap-y-1 w-[37%]">
            <label htmlFor="location" className="profile-label">
              {" "}
              Location{" "}
            </label>

            <input
              type="text"
              id="location"
              className="profile-input font-sans"
              {...register("location", { required: "Location is required" })}
            />
            {errors.location && (
              <span className="text-red-500 text-[12px]">
                {errors.location.message}
              </span>
            )}
          </div>
        </div>

        {/* ----- secoond column ---- */}

        <div className="flex gap-x-2 justify-between items-center">
          {/* ---- Education --- */}

          <div className="flex flex-col gap-y-1 w-[35%]">
            <label htmlFor="education" className="profile-label">
              {" "}
              Education{" "}
            </label>

            <input
              type="text"
              id="education"
              className="profile-input font-sans"
              {...register("education", { required: "Education is required" })}
            />
            {errors.education && (
              <span className="text-red-500 text-[12px]">
                {errors.eduaction.message}
              </span>
            )}
          </div>

          {/* ---- Institution --- */}

          <div className="flex flex-col gap-y-1 w-[35%]">
            <label htmlFor="institution1" className="profile-label">
              {" "}
              Institution{" "}
            </label>

            <input
              type="text"
              id="institution1"
              className="profile-input font-sans"
              {...register("institution1", {
                required: "Institution is required",
              })}
            />
            {errors.institution1 && (
              <span className="text-red-500 text-[12px]">
                {errors.institution1.message}
              </span>
            )}
          </div>

          {/* ------- Graduation year ------ */}

          <div className="flex flex-col gap-y-1 w-[25%]">
            <label className="profile-label">Graduation Year</label>
            <select
              {...register("graduationYear1", {
                required: "Graduation year is required",
              })}
              className="profile-input font-sans"
              defaultValue=""
            >
              <option value="" disabled>
                Select year
              </option>
              {Array.from({ length: endYear - startYear + 1 }, (_, i) => {
                const year = startYear + i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
            {errors.graduationYear1 && (
              <p className="text-red-500 text-[12px]">
                {errors.graduationYear1.message}
              </p>
            )}
          </div>
        </div>

        {/* ----- third column ----- */}
        <div className="flex gap-x-2 justify-between">
          {/* Desired Roles (Tags) */}
          <div className="flex flex-col gap-y-1 w-[60%]">
            <label className="profile-label">Select Your Desired Roles</label>

            <input
              onKeyDown={(e) => handleKeyDown(e, desiredRole, setDesiredRole)}
              placeholder="Type and press enter"
              className="profile-input"
            />

            <div className="flex flex-wrap gap-2 py-1 px-2 ">
              {desiredRole.map((role, index) => (
                <p
                  key={index}
                  className="text-[12px] px-1 py-1 rounded-[7px] cursor-pointer flex gap-x-1 items-center border border-orange-100 bg-orange-50 text-lightgray-text "
                >
                  {role}
                  <span
                    onClick={() => removeTag(role, desiredRole, setDesiredRole)}
                  >
                    <IoIosClose />
                  </span>
                </p>
              ))}
            </div>
          </div>

          {/* ----- year of experience ----- */}
          <div className="flex flex-col gap-y-1 w-[35%]">
            <label className="profile-label">Years of experience</label>
            <select
              {...register("experience", {
                required: "Experience is required",
              })}
              className="profile-input"
            >
              <option value="">Experience Level</option>
              {experienceYear.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            {errors.experienceYear && (
              <span className="text-red-500 text-[12px]">
                {errors.experienceYear.message}
              </span>
            )}
          </div>
        </div>

        {/* ----- fourth column ------- */}

        <div className="">
          {/* skills (Tags) */}

          <div className="flex flex-col gap-y-1 w-full">
            <label className="profile-label">Add Your Skills</label>

            <input
              onKeyDown={(e) => handleKeyDown(e, skills, setSkills)}
              placeholder="Type and press enter"
              className="profile-input"
            />

            <div className="flex flex-wrap gap-2 py-1 px-2 ">
              {skills.map((skill, index) => (
                <p
                  key={index}
                  className="text-[12px] px-1 py-1 rounded-[7px] cursor-pointer flex gap-x-1 items-center border border-orange-100 bg-orange-50 text-lightgray-text "
                >
                  {skill}
                  <span onClick={() => removeTag(skill, skills, setSkills)}>
                    <IoIosClose />
                  </span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* ----- fifth column ---- */}

        <div className="flex gap-x-2 justify-between items-center">
          {/* ----certificate--- */}

          <div className="flex flex-col gap-y-1 w-[35%]">
            <label htmlFor="certificate" className="profile-label">
              {" "}
              Certification & Licenses{" "}
            </label>

            <input
              type="text"
              id="certificate"
              className="profile-input font-sans"
              {...register("certificate")}
            />
            {errors.certificate && <span>{errors.certificate}</span>}
          </div>

          {/* ---- Institution --- */}

          <div className="flex flex-col gap-y-1 w-[35%]">
            <label htmlFor="institution2" className="profile-label">
              {" "}
              Institution{" "}
            </label>

            <input
              type="text"
              id="institution2"
              className="profile-input font-sans"
              {...register("institution2", {
                required: "Institution is required",
              })}
            />
            {errors.institution2 && <span>{errors.institution2}</span>}
          </div>

          {/* ------- Graduation year ------ */}

          <div className="flex flex-col gap-y-1 w-[25%]">
            <label className="profile-label">Graduation Year</label>
            <select
              {...register("graduationYear2", {
                required: "Graduation year is required",
              })}
              className="profile-input font-sans"
              defaultValue=""
            >
              <option value="" disabled>
                Select year
              </option>
              {Array.from({ length: endYear - startYear + 1 }, (_, i) => {
                const year = startYear + i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
            {errors.graduationYear2 && (
              <p className="text-red-500 text-sm">
                {errors.graduationYear2.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
};

export default Profile;
