import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { IoLocation } from "react-icons/io5";
import { HiOutlineEnvelope } from "react-icons/hi2";
import TextInput from "./components/TextInput";
import TextareaInput from "./components/TextareaInput";
import TagsInput from "./components/TagsInput";
import SelectInput from "./components/SelectInput";
import DynamicFieldSection from "./components/DynamicFieldSection";
import RadioGroupInput from "./components/RadioGroupInput";
import ExperienceFields from "./ExperienceFields";
import {
  // profileApi,
  useCreateJobseekerProfileMutation,
} from "../../../redux/apis/profileApi";

const Profile = () => {
  const {
    register,
    handleSubmit,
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
      certifications: [
        {
          certificate: "",
          institution: "",
          year: "",
        },
      ],
      education: [
        {
          education: "",
          institution: "",
          graduationYear: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: "education" });
  const {
    fields: certificationFields,
    append: appendCertification,
    remove: removeCertification,
  } = useFieldArray({ control, name: "certifications" });

  const [desiredRole, setDesiredRole] = useState([]);
  const [skills, setSkills] = useState([]);

  const statusValue = watch("status");
  const currentYear = new Date().getFullYear();
  const startYear = 1980;
  const endYear = currentYear + 5;

  const handleKeyDown = (e, state, setter) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault();
      if (!state.includes(e.target.value.trim())) {
        setter([...state, e.target.value.trim()]);
        e.target.value = "";
      }
    }
  };

  const graduationYears = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i
  );

  // this add from profileApi

  const [createJobseekerProfile, { isLoading, isSuccess, error }] =
    useCreateJobseekerProfileMutation();

  // const onSubmit = (data) => {
  //   const finalData = {
  //     ...data,
  //     desiredRole,
  //     skills,
  //   };
  //   console.log("Submitted Form Data:", finalData);
  // };

  const convertMonthToNumber = (month) => {
  const months = {
    Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
    Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
  };
  return months[month] || null;
};

const onSubmit = async (data) => {
  const formattedExperiences = data.experience.map((exp) => ({
    ...exp,
    startMonth: convertMonthToNumber(exp.startMonth),
    endMonth: convertMonthToNumber(exp.endMonth),
  }));

  const payload = {
    name: `${data.firstName} ${data.lastName}`,
    phoneNumber: data.phoneNumber,
    email: data.email,
    location: data.location,
    tagline: data.tagline,
    primaryInterest: data.primaryInterest,
    status: data.status,
    workExperiences: formattedExperiences,
    desiredRole,
    skills,
  };

  try {
    const response = await createJobseekerProfile(payload).unwrap();
    console.log("✅ Profile created successfully:", response);
  } catch (err) {
    console.error("❌ Failed to create profile:", err);
  }
};


  return (
    <form className="flex flex-col gap-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-x-7">
        {/* Left Column (Bio + Tagline) */}
        <div className="flex flex-col gap-y-3">
          <TextareaInput
            id="bio"
            label="Your Bio"
            register={register}
            errors={errors}
            required
            height="h-[260px]"
          />
          <TextareaInput
            id="tagline"
            label="Your Tagline"
            register={register}
            errors={errors}
            required
            height="h-[127px]"
          />
        </div>

        {/* Right Column Inputs */}
        <div className="flex flex-col gap-y-3 w-full ">
          {/* Name + Age + Location */}
          <div className="flex gap-x-2 justify-between">
            <TextInput
              className=""
              id="firstName"
              label="First Name"
              register={register}
              required
              errors={errors}
            />
            <TextInput
              className=""
              id="lastName"
              label="Last Name"
              register={register}
              required
              errors={errors}
            />

            {/* Age */}
            <div className="flex flex-col gap-y-1 w-[12%]">
              <SelectInput
                id="age"
                label="Age"
                register={register}
                requiredMsg="Age is required"
                error={errors.age}
                className="w-[5.625rem]"
                options={Array.from({ length: 46 }, (_, i) => i + 15)}
              />
            </div>
            {/* Location */}
            <div className="flex flex-col gap-y-1 w-[37%] relative">
              <label htmlFor="location" className="profile-label">
                Location
              </label>
              <input
                id="location"
                {...register("location", { required: "Location is required" })}
                className="profile-input-left font-sans pr-8"
              />
              <span className="absolute text-lightgray-text text-lg right-2 top-8">
                <IoLocation />
              </span>
              {errors.location && (
                <span className="text-red-500 text-[12px]">
                  {errors.location.message}
                </span>
              )}
            </div>
          </div>

          {/* Email + Phone + Gender + Interest */}
          <div className="flex gap-x-2 justify-between items-start">
            {/* Email */}
            <div className="flex flex-col gap-y-1 w-[20%] relative">
              <label className="profile-label">Add E-mail*</label>
              <input
                type="text"
                id="email"
                {...register("email", { required: "Email is required" })}
                className="profile-input-right font-sans pl-8"
              />
              <span className="absolute text-lightgray-text text-lg left-2 top-8">
                <HiOutlineEnvelope />
              </span>
              {errors.email && (
                <span className="text-red-500 text-[12px]">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-y-1 w-[26%]">
              <label className="profile-label">Phone Number*</label>
              <div className="relative">
                <span className="profile-input-digit absolute left-0">+91</span>
                <input
                  type="text"
                  id="phoneNumber"
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                  })}
                  className="profile-input-right font-sans pl-12"
                />
              </div>
              {errors.phoneNumber && (
                <span className="text-red-500 text-[12px]">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>

            {/* Gender */}
            <RadioGroupInput
              label="Gender"
              name="gender"
              options={["male", "female", "other"]}
              register={register}
              error={errors.gender}
            />

            {/* Interest */}
            <SelectInput
              id="primaryInterest"
              label="Primary Interest"
              options={[
                "Design",
                "Health-Tech",
                "Aviation-Tech",
                "IT-Tech",
                "Business",
                "Content & Copywriting"
              ]}
              register={register}
              requiredMsg="Primary interest is required"
              error={errors.primaryInterest}
            />
            {/* Status */}
            <SelectInput
              id="status"
              label="Status"
              register={register}
              requiredMsg="Status is required"
              error={errors.status}
              options={["Fresher", "Experienced"]}
            />
          </div>

          {/* Education Section - dynamic with max 2 entries */}
          <DynamicFieldSection
            fieldName="education"
            fields={educationFields}
            register={register}
            errors={errors}
            append={appendEducation}
            remove={removeEducation}
            yearOptions={graduationYears}
            yearLabel="Graduation Year"
            maxItems={2}
            inputFields={[
              { name: "education", label: "Education" },
              { name: "institution", label: "Institution" },
            ]}
          />

          {/* Experience Fields - only if status is Experienced */}
          {statusValue === "Experienced" && (
            <ExperienceFields
              fields={fields}
              register={register}
              remove={remove}
              append={append}
            />
          )}
          {/* Desired Roles */}
          <>
            <input
              type="hidden"
              {...register("desiredRole", {
                validate: () =>
                  desiredRole.length > 0 || "Select at least one desired role",
              })}
            />
            <TagsInput
              label="Select Your Desired Roles"
              tags={desiredRole}
              setTags={setDesiredRole}
              onKeyDown={(e) => handleKeyDown(e, desiredRole, setDesiredRole)}
              name="desiredRole"
              error={errors?.desiredRole}
              required
            />
          </>

          {/* Skills */}
          <>
            <input
              type="hidden"
              {...register("skills", {
                validate: () => skills.length > 0 || "Add at least one skill",
              })}
            />
            <TagsInput
              label="Add Your Skills"
              tags={skills}
              setTags={setSkills}
              onKeyDown={(e) => handleKeyDown(e, skills, setSkills)}
              name="skills"
              error={errors?.skills}
              required
            />
          </>

          {/* Certifications Section */}
          <DynamicFieldSection
            fieldName="certifications"
            fields={certificationFields}
            register={register}
            errors={errors}
            append={appendCertification}
            remove={removeCertification}
            yearOptions={graduationYears}
            yearLabel="Year"
            maxItems={3}
            inputFields={[
              { name: "certificate", label: "Certification & Licenses" },
              { name: "institution", label: "Institution" },
            ]}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-x-4">
        <button
          className="cta-btn py-2 px-4"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
        <button className="cta-btn py-2 px-4">Edit</button>
      </div>
    </form>
  );
};

export default Profile;
