import React, { useState, useEffect, useMemo, setValue } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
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
  useGetJobseekerProfileQuery,
  useUserProfileOverviewMutation,
} from "../../../redux/apis/profileApi";
import toast from "react-hot-toast";

const Profile = () => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      email: "",
      location: "",
      tagline: "",
      primaryInterest: "",
      status: "",
      bio: "",
      age: 0,
      gender: "",
      profilePicture: "", // Optional
      education: [
        {
          degree: "",
          institution: "",
          graduationYear: "",
        },
      ],
      certifications: [
        {
          name: "",
          institution: "",
          graduationYear: "",
        },
      ],
      desiredRoles: [],
      skills: [],
      experience: [],
    },
  });

  const getMonthName = useMemo(
    () => ({
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    }),
    []
  );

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
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  const [desiredRole, setDesiredRole] = useState([]);
  const [skills, setSkills] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);

  // const statusValue = watch("status");
  const statusValue = useWatch({
    control,
    name: "status",
  });

  const currentYear = new Date().getFullYear();
  const startYear = 2000;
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

  const [userProfileOverview] = useUserProfileOverviewMutation();

  // this add from profileApi
  const { data: overviewData, isLoading } = useGetJobseekerProfileQuery();
  const { _id } = overviewData.data || {};
  console.log("user destructure", _id);
  useEffect(() => {
    if (overviewData) {
      const nameParts = overviewData?.name?.split(" ") || [];

      reset({
        userId: _id || "",
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
        phoneNumber: overviewData?.phoneNumber || "",
        email: overviewData?.email || "",
        location: overviewData?.location || "",
        tagline: overviewData?.tagline || "",
        primaryInterest: overviewData?.primaryInterest || "",
        status: overviewData?.status || "",
        desiredRoles: overviewData?.desiredRoles || [],
        skills: overviewData?.skills || [],
        bio: overviewData?.bio || "",
        age: overviewData?.age || 0,
        gender: overviewData?.gender || "",
        education: overviewData?.education?.length
          ? overviewData.education.map((edu) => ({
              ...edu,
              graduationYear: Number(edu.graduationYear) || 0,
            }))
          : [{ degree: "", institution: "", graduationYear: 0 }],

        certifications: overviewData?.certifications?.length
          ? overviewData.certifications.map((cert) => ({
              ...cert,
              graduationYear: Number(cert.graduationYear) || 0,
            }))
          : [{ name: "", institution: "", graduationYear: 0 }],

        experience: overviewData?.workExperiences?.length
          ? overviewData.workExperiences.map((exp) => ({
              ...exp,
              startMonth: getMonthName(exp.startMonth) || exp.startMonth || 0,
              endMonth: getMonthName(exp.endMonth) || exp.endMonth || 0,
            }))
          : [
              {
                title: "",
                employmentType: "",
                company: "",
                startMonth: 0,
                startYear: 0,
                endMonth: 0,
                endYear: 0,
              },
            ],
      });

      setSkills(overviewData?.skills || []);
      setDesiredRole(overviewData?.desiredRoles || []);
    }
  }, [overviewData]);

  const convertMonthToNumber = (month) => {
    const months = {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    };
    return months[month] || 0;
  };

  const onSubmit = async (data) => {
    const formattedExperiences = data.experience.map((exp) => ({
      ...exp,
      startMonth: convertMonthToNumber(exp.startMonth),
      endMonth: convertMonthToNumber(exp.endMonth),
    }));

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      email: data.email,
      location: data.location,
      tagline: data.tagline,
      primaryInterest: data.primaryInterest,
      status: data.status,
      skills,
      bio: data.bio,
      age: data.age,
      gender: data.gender,

      ...(data.status === "Experienced" && {
        workExperiences: formattedExperiences,
      }),

      education: data.education.map((edu) => ({
        ...edu,
        graduationYear: edu.graduationYear ? Number(edu.graduationYear) : 0,
      })),
      certifications: data.certifications.map((cert) => ({
        ...cert,
        graduationYear: cert.graduationYear ? Number(cert.graduationYear) : 0,
      })),
      desiredRoles: desiredRole,
    };
    console.log("Data before sending to backend:", data);
    console.log("Payload Sent to Backend:", payload);

    // 👇 Add workExperience only if status is "Experienced"
    if (data.status === "Experienced") {
      payload.workExperiences =
        data.status === "Experienced" ? formattedExperiences : [];
    }

    try {
      const response = await userProfileOverview(payload).unwrap();
      toast.success("Profile saved successfully!");
      console.log("✅ Profile created successfully:", response);
    } catch (err) {
      toast.error(err?.data?.message || "Server Error");
      console.log("❌ Error creating profile:", err);
    }
    console.log("Form Data From Profile:", data);
  };

  const PrimaryInterest = [
    "Tech (Developer, Engineer)",
    "Product Management",
    "UI/UX Design",
    "Marketing & Growth",
    "Sales & BD",
    "HR & Talent",
    "Operations",
    "Finance",
    "Legal & Compliance",
    "Content & Copywriting",
    "Generalist",
  ];
  const getGraduationYears = useMemo(() => {
    return Array.from(
      { length: endYear - startYear + 1 },
      (_, i) => startYear + i
    );
  }, []);
  useEffect(() => {
    setValue("desiredRoles", desiredRole);
  }, [desiredRole]);

  useEffect(() => {
    setValue("skills", skills);
  }, [skills]);
  const ageOptions = Array.from({ length: 43 }, (_, i) => 18 + i); // [18 to 60]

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
                options={ageOptions.map((age) => ({ label: age, value: age }))}
                register={register}
                registerOptions={{
                  required: "Age is required",
                  setValueAs: (v) => Number(v),
                }}
                error={errors.age}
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
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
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
            {/* Primary Interest */}
            <SelectInput
              id="primaryInterest"
              label="Primary Interest"
              register={register}
              requiredMsg="Primary Interest is required"
              error={errors.primaryInterest}
              options={PrimaryInterest.map((v) => ({ label: v, value: v }))}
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
              { name: "degree", label: "Education" },
              { name: "institution", label: "Institution" },
              { name: "graduationYear", label: "Graduation Year" },
            ]}
          />

          {/* Experience Fields - only if status is Experienced */}
          {statusValue === "Experienced" && (
            <>
              <ExperienceFields
                fields={fields}
                register={register}
                remove={remove}
                append={append}
              />
            </>
          )}

          {/* Desired Roles */}
          <>
            <input
              type="hidden"
              {...register("desiredRoles", {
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
              // error={errors?.desiredRole}
              error={errors?.desiredRoles}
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
              { name: "name", label: "Certification & Licenses" },
              { name: "institution", label: "Institution" },
              { name: "graduationYear", label: "Year" },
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
        <button
          type="button"
          className="cta-btn py-2 px-4"
          onClick={() => setIsEditMode((prev) => !prev)}
        >
          {isEditMode ? "Cancel" : "Edit"}
        </button>
      </div>
    </form>
  );
};

export default Profile;
