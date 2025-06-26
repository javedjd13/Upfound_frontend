import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { IoLocation } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";
import { HiOutlineEnvelope } from "react-icons/hi2";

const Profile = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      experience: [
        {
          title: "",
          employmentType: "",
          company: "",
          startMonth: "",
          startYear: "",
          endMonth: "",
          endYear: "",
        },
      ],
    },
  });


  const Month = [
    
  ]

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

  const primaryInterestOptions = [
    "Design",
    "Health-Tech",
    "Aviation-Tech",
    "IT-Tech",
    "Business",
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

  const statusValue = watch("status");

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  return (
    <form className="flex flex-col gap-y-4 ">
      <div className="flex gap-x-7">
        {/* ---- bio / left side---- */}
        <div className="flex flex-col gap-y-3">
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

          <div className="flex flex-col gap-y-1 ">
            <label htmlFor="tagline" className="profile-label">
              Your Tagline{" "}
            </label>

            <textarea
              id="tagline"
              className="profile-input h-[200px]"
              placeholder="Write a brief summary about yourself"
              {...register("tagline", { required: "Tagline is required" })}
            />
            {errors.tagline && (
              <span className="text-red-500 text-[12px]">{errors.tagline}</span>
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
                {...register("firstName", {
                  required: "First Name is required",
                })}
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

            <div className="flex flex-col gap-y-1 w-[37%] relative">
              <label htmlFor="location" className="profile-label">
                {" "}
                Location{" "}
              </label>

              <input
                type="text"
                id="location"
                className="profile-input-left font-sans pr-8"
                {...register("location", { required: "Location is required" })}
              />
              {errors.location && (
                <span className="text-red-500 text-[12px]">
                  {errors.location.message}
                </span>
              )}

              <span className="absolute text-lightgray-text text-lg right-2 top-8">
                <IoLocation />
              </span>
            </div>
          </div>
          {/* ----- second column----- */}
          <div className="flex gap-x-2 justify-between items-center">
            {/* ---- email --- */}

            <div className="flex flex-col gap-y-1 w-[20%] relative">
              <label htmlFor="email" className="profile-label">
                {" "}
                Add Email*{" "}
              </label>

              <input
                type="text"
                id="email"
                className="profile-input-right font-sans  pl-8 "
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <span className="text-red-500 text-[12px]">
                  {errors.email.message}
                </span>
              )}

              <span className="absolute text-lightgray-text text-lg left-2 top-8">
                <HiOutlineEnvelope />
              </span>
            </div>

            {/* ----phone number --- */}

            <div className="flex flex-col gap-y-1 w-[26%]">
              <label htmlFor="phoneNumber" className="profile-label">
                {" "}
                Phone Number*{" "}
              </label>

              <div className="relative ">
                <span className="profile-input-digit absolute left-0">+91</span>
                <input
                  type="text"
                  id="phoneNumber"
                  className="profile-input-right font-sans pl-12"
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                  })}
                />
              </div>

              {errors.phoneNumber && (
                <span className="text-red-500 text-[12px]">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>

            {/* ---- gender --- */}

            <div className="flex flex-col gap-y-1 w-max">
              <label htmlFor="gender" className="profile-label">
                Gender*
              </label>

              <div className="flex gap-x-2">
                <input
                  type="radio"
                  name="gender"
                  id="male"
                  value="male"
                  {...register("gender")}
                />
                <label htmlFor="male" className="profile-label-radio">
                  Male
                </label>

                <input
                  type="radio"
                  name="gender"
                  id="female"
                  value="female"
                  className="bg-orange-200 radio"
                  {...register("gender")}
                />
                <label htmlFor="female" className="profile-label-radio">
                  Female
                </label>

                <input
                  type="radio"
                  name="gender"
                  id="other"
                  value="other"
                  {...register("gender")}
                />
                <label
                  htmlFor="other"
                  className="profile-label-radio text-lightgray-icon"
                >
                  Other
                </label>
              </div>

              {/* <select
              {...register("gender", { required: "Gender is required" })}
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select> */}
              {errors.gender && (
                <p className="text-red-500 text-sm">{errors.gender.message}</p>
              )}
            </div>

            {/* ---- primary interest --- */}
            <div className="flex flex-col gap-y-1 w-[22%]">
              <label htmlFor="primaryInterest" className="profile-label">
                Primary Interest
              </label>

              <select
                {...register("primaryInterest", {
                  required: "Primary interest is required",
                })}
                className="profile-input font-sans bg-white-100"
                defaultValue=""
              >
                <option value="" disabled>
                  Select interest
                </option>
                {primaryInterestOptions.map((interest, index) => (
                  <option key={index} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>
              {errors.primaryInterest && (
                <span className="text-red-500 text-sm">
                  {errors.primaryInterest.message}
                </span>
              )}
            </div>
          </div>
          {/* ----- third column ---- */}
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
                {...register("education", {
                  required: "Education is required",
                })}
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
          {/* ----- fourth column ----- */}
          <div className="flex gap-x-2 justify-between">
            {/* Desired Roles (Tags) */}
            <div className="flex flex-col gap-y-1 w-[70%]">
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
                      onClick={() =>
                        removeTag(role, desiredRole, setDesiredRole)
                      }
                    >
                      <IoIosClose />
                    </span>
                  </p>
                ))}
              </div>
            </div>

            {/* ------- status ---- */}

            <div className="flex flex-col gap-y-1 w-[28%]">
              <label className="profile-label">Status</label>
              <select
                {...register("status", { required: "Status is required" })}
                className="profile-input font-sans"
                defaultValue=""
              >
                <option value="" disabled>
                  Select status
                </option>
                <option value="Fresher">Fresher</option>
                <option value="Experienced">Experienced</option>
              </select>
              {errors.status && (
                <span className="text-red-500 text-[12px]">
                  {errors.status.message}
                </span>
              )}
            </div>
          </div>{" "}
          {/* ---- optional column -- */}
          {statusValue === "Experienced" && (
            <div className=" flex flex-col gap-y-6">
              {fields.map((item, index) => (
                <div className="flex flex-col gap-y-2 relative">
                  <div
                    key={item.id}
                    className=" pb-2 relative  font-medium flex gap-x-2 justify-between "
                  >
                    {/* Title */}
                    <label className="w-[32%]">
                      <p className="profile-label">Title</p>
                      <input
                        type="text"
                        {...register(`experience.${index}.title`)}
                        className=" profile-input font-sans w-full"
                      />
                    </label>

                    {/* Employment Type */}
                    <label className="w-[32%]">
                      <p className="profile-label">Employment Type</p>
                      <select
                        {...register(`experience.${index}.employmentType`)}
                        className="profile-input font-sans w-full"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Employment type
                        </option>
                        <option value="Full-Time">Full-Time</option>
                        <option value="Part-Time">Part-Time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                      </select>
                    </label>

                    {/* Company */}
                    <label className="w-[32%]">
                      <p className="profile-label">Company </p>
                      <input
                        type="text"
                        {...register(`experience.${index}.company`)}
                        className=" profile-input font-sans w-full"
                      />
                    </label>
                  </div>

                  <div className="flex items-center justify-between gap-x-2">
                    <div className="flex  gap-x-10 items-center">
                      {/* Start & End Date */}
                      <div className="flex gap-4">
                        <div className="w-1/2">
                          <p className="profile-label">Start Month</p>
                          <select
                            {...register(`experience.${index}.startMonth`)}
                            className="profile-input font-sans"
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Month
                            </option>
                            {[
                              "Jan",
                              "Feb",
                              "Mar",
                              "Apr",
                              "May",
                              "Jun",
                              "Jul",
                              "Aug",
                              "Sep",
                              "Oct",
                              "Nov",
                              "Dec",
                            ].map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="w-1/2">
                          <p className="profile-label">Start Year</p>
                          <select
                            {...register(`experience.${index}.startYear`)}
                            className="profile-input font-sans"
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Year
                            </option>
                            {Array.from({ length: 20 }, (_, i) => 2025 - i).map(
                              (year) => (
                                <option key={year} value={year}>
                                  {year}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-1/2">
                          <p className="profile-label">End Month</p>
                          <select
                            {...register(`experience.${index}.endMonth`)}
                            className="profile-input font-sans"
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Month
                            </option>
                            {[
                              "Jan",
                              "Feb",
                              "Mar",
                              "Apr",
                              "May",
                              "Jun",
                              "Jul",
                              "Aug",
                              "Sep",
                              "Oct",
                              "Nov",
                              "Dec",
                            ].map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="w-1/2">
                          <p className="profile-label">End Year</p>
                          <select
                            {...register(`experience.${index}.endYear`)}
                            className="profile-input font-sans"
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Year
                            </option>
                            {Array.from({ length: 20 }, (_, i) => 2025 - i).map(
                              (year) => (
                                <option key={year} value={year}>
                                  {year}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* ---- removve btn --- */}
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className=" w-max text-red-600 text-sm pr-6 "
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="text-orange-600 text-sm font-semibold"
                onClick={() =>
                  append({
                    title: "",
                    employmentType: "",
                    company: "",
                    startMonth: "",
                    startYear: "",
                    endMonth: "",
                    endYear: "",
                  })
                }
              >
                + Add more
              </button>
            </div>
          )}
          {/* ----- fifth column ------- */}
          <div className="">
            {/* skills (Tags) */}

            <div className="flex gap-x-2  w-full">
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

              {/* ----- year of experience ----- */}
              {/* <div className="flex flex-col gap-y-1 w-[28%]">
                <label className="profile-label">Years of experience</label>
                <select
                  {...register("experience", {
                    required: "Experience is required",
                  })}
                  className="profile-input font-sans"
                >
                  <option value="">Experience Level</option>
                  {experienceYear.map((item, idx) => (
                    <option key={idx} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                {errors.experience && (
                  <span className="text-red-500 text-[12px]">
                    {errors.experience.message}
                  </span>
                )}
              </div> */}
            </div>
          </div>
          {/* ----- sixth column ---- */}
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
      </div>

      {/* ---- btns --- */}

      <div className="flex justify-end gap-x-4 ">

        <button className="cta-btn py-2 px-4">Save</button>

        <button className="cta-btn py-2 px-4">Edit</button>

      </div>
    </form>
  );
};

export default Profile;
