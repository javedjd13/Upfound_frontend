import React from "react";
import { useForm } from "react-hook-form";
import { useAddJobseekerPreferencesMutation } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";
import { toast } from "react-hot-toast";

const preferencesData = [
  {
    name: "activelyLooking",
    label: "Are you actively looking for a job?*",
    options: ["Actively looking ", "Open to Work", "Not looking Now"],
    isRequired: true,
  },
  {
    name: "workArrangement",
    label: "What is your preferred work arrangement?",
    options: ["Remote", "Onsite", "Hybrid"],
    isRequired: false,
  },
  {
    name: "startupStagePreference",
    label: "Start Up Stage Preference?",
    options: [
      "Early-Stage (0-10 members)",
      "Growth Stage (10-50 members)",
      "Mature Stage (50+ members)",
    ],
    isRequired: false,
  },
  {
    name: "jobType",
    label: "What type of job are you interested in?",
    options: [
      
      "Internships",
      "Full-Time",
      "Freelance / Gig",
      "Part-Time",
      "Co-Founder Roles",
    ],
    isRequired: false,
  },
];

const Preferences = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [addJobseekerPreference, { isLoading }] =
    useAddJobseekerPreferencesMutation();

  const onSubmit = async (data) => {
    console.log("All data of preference : ", data);

    // try {
    //   await addJobseekerPreference(data).unwrap();
    //   toast.success("Preferences Added Successfully");
    // } catch (err) {
    //   console.error("Error while adding preference: ", err);
    //   toast.error("Please try again!");
    // }
  };

  if (isLoading) return <Loader />;
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-6 ">
      <div className="flex flex-col ">
        {preferencesData.map((data, idx) => (
          <div
            key={data.name}
            className={`px-4 flex gap-x-8 border-b border-lightgray-icon
          ${idx === 0 ? "pt-4 pb-6" : "py-8"}
        `}
          >
            <label
              htmlFor={data.name}
              className="w-[40%] text-base font-semibold text-lightgray-text"
            >
              {data.label}
            </label>

            <select
              className="w-[40%] border border-lightgray-icon py-3 px-4 rounded-[7px] text-sm font-semibold text-lightgray-text font-inter drop-weight"
              // {...register(data.name, { required: "This field is required" })}
              {...register(
                data.name,
                data.isRequired ? { required: "This field is required" } : {}
              )}
            >
              <option  value="" className=" ">
              Select
              </option>

              {data.options.map((opt, i) => (
                <option key={i} value={opt} className=" ">
                  {opt}
                </option>
              ))}
            </select>
            {errors[data.name] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[data.name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* ---- btns --- */}

      <div className="flex justify-end gap-x-4 ">
        <button type="submit" className="cta-btn py-2 px-4">
          Save
        </button>

        <button className="cta-btn py-2 px-4">Edit</button>
      </div>
    </form>
  );
};

export default Preferences;
