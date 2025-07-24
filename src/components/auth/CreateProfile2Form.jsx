import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router";
import profile from "../../assets/profile.png";
import pen from "../../assets/icons/pen.svg";
import { useSelector } from "react-redux";
import { useCreateRecruiterProfileMutation } from "../../redux/apis/profileApi";
import { useCreateJobseekerProfileMutation } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

import { toast } from "react-hot-toast";

const primaryInterestOptions = [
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

const CreateProfile2Form = () => {
  const navigate = useNavigate();

  const userType = useSelector((state) => state.auth.userType);
  const createFormData = useSelector((state) => state.handle.createFormData);

  const monthToNumber = (month) => {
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

  useEffect(() => {
    if (!createFormData) {
      navigate("/create-profile1");
    }
  }, [createFormData]);

  const [createRecruiterProfile, { isLoading: recruiterLoading }] =
    useCreateRecruiterProfileMutation();

  const [createJobseekerProfile, { isLoading: jobseekerLoading }] =
    useCreateJobseekerProfileMutation();

  const isLoading = recruiterLoading || jobseekerLoading;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      workExperiences: [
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

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workExperiences",
  });

  const [preview, setPreview] = useState(profile);
  const profileImage = watch("profileImage");

  const statusValue = watch("status");

  useEffect(() => {
    if (profileImage && profileImage[0]) {
      const file = profileImage[0];
      setPreview(URL.createObjectURL(file));
    }
  }, [profileImage]);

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

    const formData = new FormData();

    for (let key in payload) {
      if (key === "workExperiences" && Array.isArray(payload[key])) {
        formData.append(key, JSON.stringify(payload[key]));
      } else if (payload[key] !== undefined) {
        formData.append(key, payload[key]);
      }
    }

    const imageFile =
      optionalData?.profileImage?.[0] || watch("profileImage")?.[0];
    if (imageFile) {
      formData.append("profileImage", imageFile);
    }

    // console.log("Final payload  sent to backend:", payload);
    // console.log("FormData contents:");
    // for (let pair of formData.entries()) {
    //   console.log(`${pair[0]}: ${pair[1]}`);
    // }

    try {
      let response;
      if (userType === "RECRUITER") {
        response = await createRecruiterProfile(formData).unwrap();
      } else if (userType === "JOBSEEKER") {
        response = await createJobseekerProfile(formData).unwrap();
      }

      // console.log("Profile created:", response);

      toast.success("Profile Created Successfully");
      navigate("/community");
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
      // if (data.status === "Experienced") {
      //   payload.workExperiences = data.workExperiences; // array of objects
      // }
      if (data.status === "Experienced") {
        payload.workExperiences = data.workExperiences.map((exp) => ({
          ...exp,
          // startMonth: monthToNumber(exp.startMonth),
          // endMonth: monthToNumber(exp.endMonth),
          startMonth: exp.startMonth,
          endMonth: exp.endMonth,
          startYear: Number(exp.startYear),
          endYear: Number(exp.endYear),
        }));
      }
    }

    onSubmit(payload);
  };

  const handleSkip = async () => {
    onSubmit({});
  };

  if (isLoading) return <Loader />;

  return (
    <div className="w-full flex flex-col items-center gap-y-8  border-[0.5px] border-white-200 px-14 py-14 shadow-xl shadow-shadow-shade-100 rounded-[18px]">
      <form
        className="flex flex-col gap-y-4 w-full"
        onSubmit={handleSubmit(handleNext)}
      >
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
              accept="image/png, image/jpeg, image/webp"
              {...register("profileImage")}
              className="hidden"
              onChange={(e) =>
                setValue("profileImage", Array.from(e.target.files))
              }
            />
            <span className="text-[12px] flex items-center gap-x-1 text-black-200 font-semibold text-center">
              <img src={pen} alt="pen" />
              Add Profile Picture
            </span>
          </label>
          {/* {errors.profileImage && (
          <p className="text-red-500 text-sm">
            {errors.profileImage.message}
          </p>
        )} */}
        </div>
        {/* -- about yourself ----- */}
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
            className={`w-full border border-white-400 rounded py-1 px-3  resize-none
            ${userType === "RECRUITER" ? "" : "h-24"}
            `}
            {...register("tagline")}
          />
          {/* {errors.tagline && (
          <p className="text-red-500 text-sm">{errors.tagline.message}</p>
        )} */}
        </label>
        {/* Primary Interest Dropdown */}
        {userType === "JOBSEEKER" && (
          <label htmlFor="interest">
            <p className="label-text font-urbanist ">Primary Interest</p>
            <select
              id="interest"
              className="form-select w-full border border-white-400 bg-white-100 rounded py-3 px-3 drop"
              defaultValue=""
              {...register("primaryInterest")}
            >
              <option value="" disabled className="">
                Primary Interest
              </option>
              {primaryInterestOptions.map((option) => (
                <option key={option} className="" value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.primaryInterest && (
              <p className="text-red-500 text-sm">
                {errors.primaryInterest.message}
              </p>
            )}
          </label>
        )}
        {/* Status Dropdown */}
        {userType === "JOBSEEKER" && (
          <label htmlFor="status">
            <p className="label-text">Status*</p>
            <select
              id="status"
              className="form-select w-full border border-white-400 rounded py-3 px-3 drop"
              defaultValue=""
              {...register("status", { required: "Status is required" })}
            >
              <option value="" disabled>
                Status
              </option>
              <option value="Fresher">Fresher</option>
              <option value="Experienced">Experienced</option>
            </select>
            {errors.status && (
              <p className="text-red-500 text-sm">{errors.status.message}</p>
            )}
          </label>
        )}

        {/* Work Experience - Conditional & Dynamic */}
        {statusValue === "Experienced" && (
          <div className=" pt-4">
            <h3 className="font-semibold text-lg">Work Experience</h3>

            {fields.map((item, index) => (
              <div
                key={item.id}
                className="pt-8 pb-2 relative text-base font-medium flex flex-col gap-y-4"
              >
                {/* Title */}
                <label>
                  <p className="">Title</p>
                  <input
                    type="text"
                    {...register(`workExperiences.${index}.title`, {
                      required: "Title is required",
                    })}
                    className=" w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                  />
                  {errors.workExperiences?.[index]?.title && (
                    <p className="text-red-500 text-sm">
                      {errors.workExperiences[index].title.message}
                    </p>
                  )}
                </label>

                {/* Employment Type */}
                <label>
                  <p className="">Employment Type</p>
                  <select
                    {...register(`workExperiences.${index}.employmentType`, {
                      required: "Employment type is required",
                    })}
                    className="form-select w-full border border-white-400 rounded py-3 px-3 drop text-[12px]"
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
                  {errors.workExperiences?.[index]?.employmentType && (
                    <p className="text-red-500 text-sm">
                      {errors.workExperiences[index].employmentType.message}
                    </p>
                  )}
                </label>

                {/* Company */}
                <label>
                  <p className="">Company or Organization</p>
                  <input
                    type="text"
                    {...register(`workExperiences.${index}.company`, {
                      required: "Company name is required",
                    })}
                    className=" w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                  />
                  {errors.workExperiences?.[index]?.company && (
                    <p className="text-red-500 text-sm">
                      {errors.workExperiences[index].company.message}
                    </p>
                  )}
                </label>

                {/* Start & End Date */}
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <p className="">Start Month</p>
                    <select
                      {...register(`workExperiences.${index}.startMonth`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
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
                      ].map((m, idx) => (
                        <option key={idx} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="w-1/2">
                    <p className="">Start Year</p>
                    <select
                      {...register(`workExperiences.${index}.startYear`, {
                        required: "Start year is required",
                      })}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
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
                    {errors.workExperiences?.[index]?.startYear && (
                      <p className="text-red-500 text-sm">
                        {errors.workExperiences[index].startYear.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <p className="">End Month</p>
                    <select
                      {...register(`workExperiences.${index}.endMonth`)}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px] "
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
                      ].map((m, idx) => (
                        <option key={idx} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="w-1/2">
                    <p className="">End Year</p>
                    <select
                      {...register(`workExperiences.${index}.endYear`, {
                        required: "End year is required",
                      })}
                      className="form-select w-full border border-white-400 rounded py-2 px-3 drop text-[12px]"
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
                    {errors.workExperiences?.[index]?.endYear && (
                      <p className="text-red-500 text-sm">
                        {errors.workExperiences[index].endYear.message}
                      </p>
                    )}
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
        {/* Buttons */}
        <div className="flex items-center w-full justify-between mt-8 text-xl">
          <button
            type="button"
            disabled={recruiterLoading || jobseekerLoading}
            onClick={handleSkip}
            className="cta-btn px-12 py-2"
          >
            Skip
          </button>

          <button
            type="submit"
            disabled={recruiterLoading || jobseekerLoading}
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
