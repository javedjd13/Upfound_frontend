import React from "react";
import { useForm } from "react-hook-form";

const preferencesData = [
  {
    name: "activelyLooking",
    label: "Are you actively looking for a job?",
    options: [
      "Actively looking ",
      "Open to Work",
      "Not looking Now",
    ],
  },
  {
    name: "workArrangement",
    label: "What is your preferred work arrangement?",
    options: ["Remote", "Onsite", "Hybrid"],
  },
  {
    name: "startupStagePreference",
    label: "Start Up Stage Preference?",
    options: ["Early-Stage (0-10 members)", "Growth Stage (10-50 members)", "Mature Stage (50+ members)"],
  },
  {
    name: "jobType",
    label: "What type of job are you interested in?",
    options: ["Internsships", "Full-Time", "Freelance / Gig", "Part-Time", "Co-Founder Roles"],
  },
];

const Preferences = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  //Add submit handle

  return (
    <form className="flex flex-col gap-y-6 ">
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
              {...register(data.name, { required: "This field is required" })}
            >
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
        <button className="cta-btn py-2 px-4">Save</button>

        <button className="cta-btn py-2 px-4">Edit</button>
      </div>
    </form>
  );
};

export default Preferences;
