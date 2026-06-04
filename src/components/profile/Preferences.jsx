import { useForm, useWatch } from "react-hook-form";
import { useState, useEffect } from "react";
import { useAddJobseekerPreferencesMutation } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";
import { toast } from "react-hot-toast";

const preferencesData = [
  {
    name: "activelyLooking",
    label: "Are you actively looking for a job?*",
    options: ["Actively Looking", "Open to Work", "Not Looking Now"],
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
      "Internship",
      "Full Time",
      "Freelance",
      "Part-Time",
      "Co-Founder",
      "Advisor/Mentors",
    ],
    isRequired: false,
  },
];

const Preferences = ({profileData , setActiveTab}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm();

   const [isEditable, setIsEditable] = useState(true);

  useEffect(() => {
    if (profileData.workArrangement || profileData.startupStagePreference || profileData.jobType && profileData.activelyLooking) {
      setIsEditable(false)
      reset({
        activelyLooking: profileData.activelyLooking || "",
        workArrangement: profileData.workArrangement || "",
        startupStagePreference: profileData.startupStagePreference || "",
        jobType: profileData.jobType || "",
      });
    }else{
      setIsEditable(true);
      reset({
        activelyLooking: "",
        workArrangement: "",
        startupStagePreference: "",
        jobType: "",
      });
    }
  }, [profileData, reset]);



  const [isReadOnly, setIsReadOnly] = useState(false);
 
  const [addJobseekerPreference, { isLoading }] =
    useAddJobseekerPreferencesMutation();

  const watchAll = useWatch({ control });

  const onSubmit = async (data) => {
    try {
      console.log("All data of preference : ", data);
      await addJobseekerPreference(data).unwrap();
      toast.success("Preferences added successfully");
      setIsEditable(false);
      setActiveTab("Culture");
      // setIsReadOnly(true);
    } catch (err) {
      console.error("Error while adding preference:", err);
      toast.error("Please try again!");
    }
  };

  const handleEdit = () => {
    toast("You can now edit your preferences");
    // setIsReadOnly(false);
    setIsEditable(true);
  };

  if (isLoading) return <Loader />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-auto h-full bg-white border border-[#E7E7F1] rounded-[10px] p-6 overflow-y-auto">
      <div className="flex flex-col">
        {preferencesData.map((pref, idx) => (
          <div
            key={pref.name}
            className={`px-4 flex gap-x-8 border-b border-lightgray-icon ${
              idx === 0 ? "pt-4 pb-6" : "py-8"
            }`}
          >
            <label
              htmlFor={pref.name}
              className="w-[40%] text-base font-semibold text-lightgray-text"
            >
              {pref.label}
            </label>

            <div className="w-[40%]">
              <select
                {...register(
                  pref.name,
                  pref.isRequired ? { required: "This field is required" } : {}
                )}
                // disabled={isReadOnly}
                onFocus={() => console.log("Dropdown focused")}
                onBlur={() => console.log("Dropdown lost focus")}
                disabled={!isEditable}
                className={`w-full border border-lightgray-icon py-3 px-4 rounded-[7px] text-sm font-semibold text-lightgray-text font-inter drop ${
                  !isEditable ? "bg-lightgray-200 cursor-not-allowed" : ""
                }`}
              >
                <option value="">Select</option>
                {pref.options.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors[pref.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[pref.name]?.message}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}

      <div className="flex justify-end gap-x-4 px-4 pb-4">
        {!isEditable && (
          <button
            type="button"
            className="cta-btn py-2 px-4"
            onClick={handleEdit}
          >
            Edit
          </button>
        )}
        {isEditable && (
          <button type="submit" className="cta-btn py-2 px-4">
            Save
          </button>
        )}
      </div>

      {/* <div className="flex justify-end gap-x-4 px-4 pb-4">
        {!isReadOnly && (
          <button type="submit" className="cta-btn py-2 px-4">
            Save
          </button>
        )}
        {isReadOnly && (
          <button
            type="button"
            className="cta-btn py-2 px-4"
            onClick={handleEdit}
          >
            Edit
          </button>
        )}
      </div> */}
    </form>
  );
};

export default Preferences;
