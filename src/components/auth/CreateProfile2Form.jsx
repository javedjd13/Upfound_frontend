import React, { useEffect, useMemo, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import profile from "../../assets/profile.png";
import pen from "../../assets/icons/pen.svg";
import { useCreateRecruiterProfileMutation, useCreateJobseekerProfileMutation } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

// Constants
const PRIMARY_INTEREST_OPTIONS = [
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

const MONTHS = [
  { name: "Jan", value: 1 },
  { name: "Feb", value: 2 },
  { name: "Mar", value: 3 },
  { name: "Apr", value: 4 },
  { name: "May", value: 5 },
  { name: "Jun", value: 6 },
  { name: "Jul", value: 7 },
  { name: "Aug", value: 8 },
  { name: "Sep", value: 9 },
  { name: "Oct", value: 10 },
  { name: "Nov", value: 11 },
  { name: "Dec", value: 12 },
];

const YEARS = Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i);

const EMPLOYMENT_TYPES = [
  { value: "Full-Time", label: "Full-Time" },
  { value: "Part-Time", label: "Part-Time" },
  { value: "Internship", label: "Internship" },
  { value: "Contract", label: "Contract" },
];

const STATUS_OPTIONS = [
  { value: "Fresher", label: "Fresher" },
  { value: "Experienced", label: "Experienced" },
];

const CreateProfile2Form = () => {
  const navigate = useNavigate();
  const userType = useSelector((state) => state.auth.userType);
  const createFormData = useSelector((state) => state.handle.createFormData);

  const [createRecruiterProfile, { isLoading: recruiterLoading }] = useCreateRecruiterProfileMutation();
  const [createJobseekerProfile, { isLoading: jobseekerLoading }] = useCreateJobseekerProfileMutation();

  const isLoading = recruiterLoading || jobseekerLoading;
  const [preview, setPreview] = useState(profile);

  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      workExperiences: [{
        title: "",
        employmentType: "",
        company: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
      }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workExperiences",
  });

  const profileImage = watch("profileImage");
  const statusValue = watch("status");

  // Check if form data exists
  useEffect(() => {
    if (!createFormData) {
      navigate("/create-profile1");
    }
  }, [createFormData, navigate]);

  // Handle image preview
  useEffect(() => {
    if (profileImage?.[0]) {
      const file = profileImage[0];
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      
      // Cleanup
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [profileImage]);

  const transformWorkExperiences = (experiences) => {
    return experiences.map(exp => ({
      ...exp,
      startMonth: MONTHS.find(m => m.name === exp.startMonth)?.value || null,
      endMonth: MONTHS.find(m => m.name === exp.endMonth)?.value || null,
    }));
  };

  const onSubmit = async (optionalData) => {
    const previousDataOb = {
      name: createFormData?.name,
      phoneNumber: createFormData?.phoneNumber,
      location: createFormData?.location,
      ...(userType === "RECRUITER" && {
        emailId: createFormData?.emailId,
        companyName: createFormData?.companyName,
        designation: createFormData?.designation,
      }),
      ...(userType === "JOBSEEKER" && {
        email: createFormData?.emailId,
      }),
    };

    const payload = {
      ...previousDataOb,
      ...optionalData,
    };

    // Transform work experiences if needed
    if (payload.workExperiences) {
      payload.workExperiences = transformWorkExperiences(payload.workExperiences);
    }

    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === "workExperiences") {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      }
    });

    // Handle profile image
    const imageFile = optionalData?.profileImage?.[0];
    if (imageFile) {
      formData.append("profileImage", imageFile);
    }

    try {
      const response = userType === "RECRUITER" 
        ? await createRecruiterProfile(formData).unwrap()
        : await createJobseekerProfile(formData).unwrap();


    toast.success("Profile Created Successfully", {
      duration: 2000, // Show for 2 seconds
      position: 'top-center'
    });

    // Wait for the toast to complete before navigating
    await new Promise(resolve => setTimeout(resolve, 2100)); // Slightly longer than toast duration
    
    // Navigate to community
    navigate("/community", { replace: true });
    } catch (err) {
      console.error("Error creating profile:", err);
      toast.error("Problem while creating profile, try again");
    }
  };

  const handleNext = async (data) => {
    const payload = {
      tagline: data.tagline,
      profileImage: data.profileImage,
    };

    if (userType === "RECRUITER") {
      payload.aboutCompany = data.aboutCompany;
    }

    if (userType === "JOBSEEKER") {
      payload.primaryInterest = data.primaryInterest;
      payload.status = data.status;
      if (data.status === "Experienced") {
        payload.workExperiences = data.workExperiences; // array of objects
      }
    }

    onSubmit(payload);
  };

  const handleSkip = async () => {
    onSubmit({});
  };


  if (isLoading) return <Loader />;

  return (
    <div className="w-full flex flex-col items-center gap-y-8">
      <form className="flex flex-col gap-y-4 w-full" onSubmit={handleSubmit(handleNext)}>
        {/* Profile Image */}
        <div className="flex flex-col items-center">
          <label className="cursor-pointer relative flex flex-col items-center gap-y-2">
            <img
              src={preview}
              alt="Profile Preview"
              className="w-24 h-24 rounded-full object-contain border border-white-200"
            />
            <input
              type="file"
              accept="image/*"
              {...register("profileImage")}
              className="hidden"
              onChange={(e) => setValue("profileImage", e.target.files ? Array.from(e.target.files) : [])}
            />
            <span className="text-[12px] flex items-center gap-x-1 text-black-200 font-semibold text-center">
              <img src={pen} alt="pen" />
              Add Profile Picture
            </span>
          </label>
        </div>

        {/* About Yourself (Recruiter only) */}
        {userType === "RECRUITER" && (
          <label htmlFor="about">
            <p className="label-text">About Yourself</p>
            <textarea
              id="about"
              className="w-full border border-white-400 rounded py-2 px-3 h-24 resize-none"
              {...register("aboutCompany")}
            />
          </label>
        )}

        {/* Tagline */}
        <label htmlFor="tagline">
          <p className="label-text">Tagline</p>
          <textarea
            id="tagline"
            className={`w-full border border-white-400 rounded py-1 px-3 resize-none ${
              userType === "RECRUITER" ? "" : "h-24"
            }`}
            {...register("tagline")}
          />
        </label>

        {/* Primary Interest (Jobseeker only) */}
        {userType === "JOBSEEKER" && (
          <label htmlFor="interest">
            <p className="label-text font-urbanist">Primary Interest</p>
            <select
              id="interest"
              className="form-select w-full border border-white-400 bg-white-100 rounded py-3 px-3 drop"
              defaultValue=""
              {...register("primaryInterest")}
            >
              <option value="" disabled>Primary Interest</option>
              {PRIMARY_INTEREST_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.primaryInterest && (
              <p className="text-red-500 text-sm">{errors.primaryInterest.message}</p>
            )}
          </label>
        )}

        {/* Status (Jobseeker only) */}
        {userType === "JOBSEEKER" && (
          <label htmlFor="status">
            <p className="label-text">Status*</p>
            <select
              id="status"
              className="form-select w-full border border-white-400 rounded py-3 px-3 drop"
              defaultValue=""
              {...register("status", { required: "Status is required" })}
            >
              <option value="" disabled>Status</option>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            {errors.status && (
              <p className="text-red-500 text-sm">{errors.status.message}</p>
            )}
          </label>
        )}

        {/* Work Experience (Conditional & Dynamic) */}
        {statusValue === "Experienced" && (
          <div className="pt-4">
            <h3 className="font-semibold text-lg">Work Experience</h3>

            {fields.map((item, index) => (
              <div key={item.id} className="pt-8 pb-2 relative text-base font-medium flex flex-col gap-y-4">
                {/* Title */}
                <label>
                  <p>Title</p>
                  <input
                    type="text"
                    {...register(`workExperiences.${index}.title`)}
                    className="w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                  />
                </label>

                {/* Employment Type */}
                <label>
                  <p>Employment Type</p>
                  <select
                    {...register(`workExperiences.${index}.employmentType`)}
                    className="form-select w-full border border-white-400 rounded py-3 px-3 drop text-[12px]"
                    defaultValue=""
                  >
                    <option value="" disabled>Employment type</option>
                    {EMPLOYMENT_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </label>

                {/* Company */}
                <label>
                  <p>Company or Organization</p>
                  <input
                    type="text"
                    {...register(`workExperiences.${index}.company`)}
                    className="w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                  />
                </label>

                {/* Start & End Date */}
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <p>Start Month</p>
                    <select
                      {...register(`workExperiences.${index}.startMonth`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
                      defaultValue=""
                    >
                      <option value="" disabled>Month</option>
                      {MONTHS.map((month) => (
                        <option key={month.value} value={month.name}>{month.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="w-1/2">
                    <p>Start Year</p>
                    <select
                      {...register(`workExperiences.${index}.startYear`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
                      defaultValue=""
                    >
                      <option value="" disabled>Year</option>
                      {YEARS.map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <p>End Month</p>
                    <select
                      {...register(`workExperiences.${index}.endMonth`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
                      defaultValue=""
                    >
                      <option value="" disabled>Month</option>
                      {MONTHS.map((month) => (
                        <option key={month.value} value={month.name}>{month.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="w-1/2">
                    <p>End Year</p>
                    <select
                      {...register(`workExperiences.${index}.endYear`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
                      defaultValue=""
                    >
                      <option value="" disabled>Year</option>
                      {YEARS.map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="absolute top-4 right-2 text-red-600 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              className="text-orange-600 mt-2 text-sm font-semibold"
              onClick={() => append({
                title: "",
                employmentType: "",
                company: "",
                startMonth: "",
                startYear: "",
                endMonth: "",
                endYear: "",
              })}
            >
              + Add more
            </button>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center w-full justify-between mt-8 text-xl">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleSkip}
            className="cta-btn px-12 py-2"
          >
            Skip
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="cta-btn px-12 py-2"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProfile2Form;