import { useState, useEffect, useMemo, setValue, useRef } from "react";
import { useForm, useFieldArray, useWatch, set } from "react-hook-form";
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

const Profile = ({ setActiveTab }) => {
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
      profilePicture: "",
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
      workExperience: [
        {
          workExperiences: [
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
        },
      ],
    },
  });

  const getMonthName = useMemo(
    () => ({
      1: "Jan",
      2: "Feb",
      3: "Mar",
      4: "Apr",
      5: "May",
      6: "Jun",
      7: "Jul",
      8: "Aug",
      9: "Sep",
      10: "Oct",
      11: "Nov",
      12: "Dec",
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
  const [isEditMode, setIsEditMode] = useState(true);
  // const [profileInitialized, setProfileInitialized] = useState(false);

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
  // console.log("user destructure", _id);
  const hasInitialData = useRef(false); // 👈 useRef to track first render only

  console.log("Profile Overview Data: ", overviewData?.data);
  useEffect(() => {
    if (overviewData?.data) {
      // setProfileInitialized(true);

      const nameParts = overviewData?.data?.name?.split(" ") || [];

      reset({
        userId: _id || "",
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
        phoneNumber: overviewData?.data?.phoneNumber || "",
        email: overviewData?.data?.email || "",
        location: overviewData?.data?.location || "",
        tagline: overviewData?.data?.tagline || "",
        primaryInterest: overviewData?.data?.primaryInterest || "",
        status: overviewData?.data?.status || "",
        desiredRoles: overviewData?.data?.desiredRoles || [],
        skills: overviewData?.data?.skills || [],
        bio: overviewData?.data?.bio || "",
        age: overviewData?.data?.age || 0,
        gender: overviewData?.data?.gender || "",
        education:
          overviewData?.data?.userEducation?.length > 0
            ? overviewData.data.userEducation
                .flatMap((eduEntry) => eduEntry.education) // take all array values
                .filter(Boolean)
                .map((edu) => ({
                  ...edu,
                  graduationYear: Number(edu.graduationYear) || 0,
                }))
            : [{ degree: "", institution: "", graduationYear: 0 }],

        certifications: overviewData?.data?.certifications?.length
          ? overviewData?.data?.certifications.map((cert) => ({
              ...cert,
              graduationYear: Number(cert.graduationYear) || 0,
            }))
          : [{ name: "", institution: "", graduationYear: 0 }],
        experience:
          overviewData?.data?.workExperience?.length &&
          Array.isArray(overviewData?.data?.workExperience[0]?.workExperiences)
            ? overviewData.data.workExperience[0]?.workExperiences.map(
                (exp) => ({
                  ...exp,
                  startMonth: getMonthName?.[exp.startMonth],
                  endMonth: getMonthName?.[exp.endMonth],
                })
              )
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

      setSkills(overviewData?.data?.skills || []);
      setDesiredRole(overviewData?.data?.desiredRoles || []);
      setIsEditMode(true); // ← This is already present
    }
  }, [overviewData]);
  console.log(overviewData?.data?.workExperience);
  const convertMonthToNumber = (m) => {
    if (!m) return 0; // handle null, undefined, ""
    if (typeof m === "number") return m;

    const monthMap = {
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

    return monthMap[m];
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

      ...(data.status === "EXPERIENCED" && {
        workExperiences: formattedExperiences ?? [],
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

    try {
      const response = await userProfileOverview(payload).unwrap();
      toast.success("Profile saved successfully!");
      console.log("✅ Profile created successfully:", response);
      // 🔐 Make form read-only after saving
      setIsEditMode(false); // ← This is already present
      setActiveTab("Resume");
    } catch (err) {
      toast.error(err?.data?.message || "Server Error");
      console.log("❌ Error creating profile:", err);
    }
    console.log("Form Data From Profile:", data);
  };

  const PrimaryInterest = {
    TECH_DEVELOPER_ENGINEER: "Tech (Developer, Engineer)",
    PRODUCT_MANAGEMENT: "Product Management",
    UI_UX_DESIGN: "UI/UX Design",
    MARKETING_GROWTH: "Marketing & Growth",
    SALES_BD: "Sales & BD",
    HR_TALENT: "HR & Talent",
    OPERATIONS: "Operations",
    FINANCE: "Finance",
    LEGAL_COMPLIANCE: "Legal & Compliance",
    CONTENT_COPYWRITING: "Content & Copywriting",
    GENERALIST: "Generalist",
  };
  const PrimaryInterestOptions = Object.entries(PrimaryInterest).map(
    ([key, value]) => ({
      label: value, // what user sees
      value: key, // what backend gets
    })
  );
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
    <form
      className="w-full h-full bg-white border border-[#E7E7F1] rounded-[10px] p-6 overflow-y-auto overflow-x-hidden"
      onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-wrap lg:flex-nowrap gap-7">
        {/* Left Column (Bio + Tagline) */}
        <div className="flex flex-col gap-y-3 text-[#6C6C6C] font-urbanist font-semibold leading-[100%] flex-[0.4] min-w-[200px] max-w-[300px]">
          <TextareaInput
            disabled={!isEditMode}
            id="bio"
            label="Your Bio"
            register={register}
            errors={errors}
            required
            height="h-[260px]"
            labelClassName="text-[16px] text-black"
            inputClassName="text-[14px] tracking-[2%] text-[#6C6C6C]"
          />
          <TextareaInput
            id="tagline"
            disabled={!isEditMode}
            label="Your Tagline"
            register={register}
            errors={errors}
            height="h-[127px]"
            labelClassName="text-[16px] text-black"
            inputClassName="text-[14px] tracking-[2%] text-[#6C6C6C]"
          />
        </div>

        {/* Right Column Inputs */}
        <div className="flex flex-col gap-y-3 flex-1 min-w-[280px]">
          {/* Name + Age + Location */}
          <div className="flex flex-wrap gap-2">
            <TextInput
              id="firstName"
              label="First Name"
              disabled={!isEditMode}
              register={register}
              required
              errors={errors}
              className="flex-1 min-w-[140px]"
            />
            <TextInput
              id="lastName"
              label="Last Name"
              disabled={!isEditMode}
              register={register}
              required
              errors={errors}
              className="flex-1 min-w-[140px]"
            />

            {/* Age */}
            <div className="flex flex-col gap-y-1 max-w-[80px] flex-shrink-0">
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
            <div className="flex flex-col gap-y-1 flex-1 min-w-[180px] relative">
              <label htmlFor="location" className="profile-label">
                Location
              </label>
              <input
                readOnly={!isEditMode}
                id="location"
                {...register("location", { required: "Location is required" })}
                className="profile-input-left font-sans pr-8 w-full"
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

          {/* Email + Phone + Gender + Interest + Status */}
          <div className="flex gap-2 items-start">
            {/* Email */}
            <div className="flex flex-col gap-y-1 w-[220px] relative">
              <label className="profile-label">Add E-mail*</label>
              <input
                readOnly={!isEditMode}
                type="text"
                id="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
                className="profile-input-right font-sans pl-8 w-full"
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
            <div className="flex flex-col gap-y-1 w-[180px]">
              <label className="profile-label">Phone Number*</label>
              <div className="relative">
                <span className="profile-input-digit absolute left-0">+91</span>
                <input
                  readOnly={!isEditMode}
                  type="text"
                  id="phoneNumber"
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                  })}
                  className="profile-input-right font-sans pl-12 w-full"
                />
              </div>
              {errors.phoneNumber && (
                <span className="text-red-500 text-[12px]">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>

            {/* Gender */}
            <div className="w-[150px]">
              <RadioGroupInput
                disabled={!isEditMode}
                label="Gender"
                name="gender"
                options={["male", "female", "other"]}
                register={register}
                error={errors.gender}
              />
            </div>

            {/* Primary Interest */}
            <div className="w-[150px]">
              <SelectInput
                id="primaryInterest"
                label="Primary Interest"
                register={register}
                requiredMsg="Primary Interest is required"
                error={errors.primaryInterest}
                options={PrimaryInterestOptions}
              />
            </div>

            {/* Status */}
            <div className="w-[120px]">
              <SelectInput
                id="status"
                label="Status"
                register={register}
                requiredMsg="Status is required"
                error={errors.status}
                options={["FRESHER", "EXPERIENCED"]}
              />
            </div>
          </div>

          {/* Experience (only if Experienced) */}
          {statusValue === "EXPERIENCED" && (
            <ExperienceFields
              fields={fields}
              disabled={!isEditMode}
              register={register}
              remove={remove}
              append={append}
            />
          )}

          {/* Education Section */}
          <DynamicFieldSection
            fieldName="education"
            fields={educationFields}
            register={register}
            errors={errors}
            append={appendEducation}
            remove={removeEducation}
            disabled={!isEditMode}
            yearOptions={graduationYears}
            yearLabel="Graduation Year"
            maxItems={2}
            inputFields={[
              { name: "degree", label: "Education" },
              { name: "institution", label: "Institution" },
              { name: "graduationYear", label: "Graduation Year" },
            ]}
          />

          {/* Desired Roles */}
          <>
            <input
              readOnly={!isEditMode}
              type="hidden"
              {...register("desiredRoles")}
            />
            <TagsInput
              label="Select Your Desired Roles"
              tags={desiredRole}
              setTags={isEditMode ? setDesiredRole : () => {}}
              onKeyDown={(e) => handleKeyDown(e, desiredRole, setDesiredRole)}
              name="desiredRoles"
              error={errors?.desiredRoles}
              disabled={!isEditMode}
            />
          </>

          {/* Skills */}
          <>
            <input
              readOnly={!isEditMode}
              type="hidden"
              {...register("skills")}
            />
            <TagsInput
              label="Add Your Skills"
              tags={skills}
              setTags={isEditMode ? setSkills : () => {}}
              onKeyDown={
                isEditMode
                  ? (e) => handleKeyDown(e, skills, setSkills)
                  : undefined
              }
              name="skills"
              error={errors?.skills}
              disabled={!isEditMode}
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
      <div className="flex justify-end gap-x-4 mt-4 flex-wrap">
        <button
          className="cta-btn py-2 px-4"
          type="submit"
          disabled={isLoading || !isEditMode}>
          {isLoading ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="cta-btn py-2 px-4"
          onClick={() => setIsEditMode((prev) => !prev)}>
          {isEditMode ? "Cancel" : "Edit"}
        </button>
      </div>
    </form>
  );
};

export default Profile;
