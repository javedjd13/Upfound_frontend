

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import profile from "../../assets/profile.png";
import pen from "../../assets/icons/pen.svg";
import { useSelector , useDispatch } from "react-redux";
import { useCreateRecruiterProfileMutation } from "../../redux/apis/profileApi";
import { useCreateJobseekerProfileMutation } from "../../redux/apis/profileApi";
import Loader from '../common/Loader'
import { setUserProfile } from "../../redux/slices/profileSlice";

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
  const location = useLocation();
  const previousData = location.state;
  const navigate = useNavigate();

  const userType = useSelector((state) => state.auth.userType);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!previousData) {
      navigate("/create-profile1");
    }
  }, []);

  // const [createRecruiterProfile, { data, error, isLoading }] =
  //   useCreateRecruiterProfileMutation();

  const [createRecruiterProfile, { error: recruiterError, isLoading: recruiterLoading }] =
    useCreateRecruiterProfileMutation();

  const [createJobseekerProfile , {error: jobSeekrError , isLoading: jobseekerLoading}] = useCreateJobseekerProfileMutation();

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

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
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

  // const onSubmit = async (data) => {
  //   const formData = new FormData();

  //   // console.log("Previous data : ", previousData);
  //   formData.append("name", previousData?.name);
  //   formData.append("phoneNumber", previousData?.phoneNumber);
  //   formData.append("emailId", previousData?.emailId);
  //   formData.append("location", previousData?.location);
  //   if (userType === "RECRUITER") {
  //     formData.append("companyName", previousData?.companyName);
  //     formData.append("role", previousData?.role);
  //     formData.append("about", data.role);
  //   }
  //   if (userType === "JOBSEEKER") {
  //     formData.append("interest", data.interest);
  //     formData.append("status", data.status);
  //     if (data.status === "Experienced") {
  //       formData.append("experience", JSON.stringify(data.experience));
  //     }
  //   }
  //   if (data.profileImage) {
  //     formData.append("profileImage", data.profileImage[0]);
  //   }

  //   formData.append("tagline", data.tagline);

  //   console.log("Form Submitted", formData);

  //   try {
  //     const response = await createRecruiterProfile(formData).unwrap();
  //     console.log("Profile created:", response);
  //     // console.log("Data in profie:" , data)
  //     alert("Profile created successfully!");
  //     // Send formData to backend here...
  //     navigate("/community");
  //   } catch (err) {
  //     console.error("Error creating recruiter profile:", err);
  //     alert("Error creating profile.");
  //   }
  // };

  const onSubmit = async (optionalData) => {
    
    const previousDataOb = {
      name: previousData?.name,
      phoneNumber: previousData?.phoneNumber,
      emailId: previousData?.emailId,
      location: previousData?.location,
      ...(userType === "RECRUITER" && {
        companyName: previousData?.companyName,
        designation: previousData?.designation,
      }),
    };

 
    const payload = {
      ...previousDataOb,
      ...optionalData,
    };

    // Remove any undefined values 
    Object.keys(payload).forEach(
      (key) => payload[key] === undefined && delete payload[key]
    );

    console.log("Final payload  sent to backend:", payload);

    try {
      let response;
      if (userType === "RECRUITER") {
        response = await createRecruiterProfile(payload).unwrap();
      } else if (userType === "JOBSEEKER") {
        response = await createJobseekerProfile(payload).unwrap();
      }

      // console.log("Profile created:", response);
      dispatch(setUserProfile(response.data))
 
      navigate("/community");
    } catch (err) {
      console.error("Error creating profile:", err);
   
    }
  };
  

  const handleNext = async (data) => {

    //here we also handle profile image , because we send json data so till we cant send files

    const payload = {
      tagline: data.tagline,
    };

    if (userType === "RECRUITER") {
      payload.aboutCompany = data.aboutCompany;
    }

    if (userType === "JOBSEEKER") {
      payload.interest = data.interest;
      payload.status = data.status;
      if (data.status === "Experienced") {
        payload.experience = data.experience; // array of objects
      }
    }

    onSubmit(payload);
  };

  const handleSkip = async () => {
    onSubmit({});
  };

  if (isLoading) return <Loader />;

  return (

        <div className="w-full flex flex-col items-center gap-y-8 border">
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
                  accept="image/*"
                  {...register("profileImage")}
                  className="hidden"
                  onChange={(e) => setValue("profileImage", e.target.files)}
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
                  {...register("interest")}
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
                {errors.interest && (
                  <p className="text-red-500 text-sm">
                    {errors.interest.message}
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
                  <p className="text-red-500 text-sm">
                    {errors.status.message}
                  </p>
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
                        {...register(`experience.${index}.title`)}
                        className=" w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                      />
                    </label>

                    {/* Employment Type */}
                    <label>
                      <p className="">Employment Type</p>
                      <select
                        {...register(`experience.${index}.employmentType`)}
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
                    </label>

                    {/* Company */}
                    <label>
                      <p className="">Company or Organization</p>
                      <input
                        type="text"
                        {...register(`experience.${index}.company`)}
                        className=" w-full border border-white-400 rounded py-2 px-3 text-[12px]"
                      />
                    </label>

                    {/* Start & End Date */}
                    <div className="flex gap-4">
                      <div className="w-1/2">
                        <p className="">Start Month</p>
                        <select
                          {...register(`experience.${index}.startMonth`)}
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
                          ].map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="w-1/2">
                        <p className="">Start Year</p>
                        <select
                          {...register(`experience.${index}.startYear`)}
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
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-1/2">
                        <p className="">End Month</p>
                        <select
                          {...register(`experience.${index}.endMonth`)}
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
                          ].map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="w-1/2">
                        <p className="">End Year</p>
                        <select
                          {...register(`experience.${index}.endYear`)}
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
                disabled={recruiterLoading || jobSeekerLoading}
                onClick={handleSkip}
                className="cta-btn px-12 py-2"
              >
                Skip
              </button>

              <button
                type="submit"
                disabled={recruiterLoading || jobSeekerLoading}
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
