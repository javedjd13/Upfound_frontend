import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  useAddJobseekerCultureMutation,
  useGetJobseekerProfileQuery,
} from "../../redux/apis/profileApi";
import { toast } from "react-hot-toast";
import Loader from "../common/Loader";

const cultureQuestions = [
  {
    name: "nextJobGoals",
    label: "What are you looking for in your next job?*",
    isRequired: true,
  },
  {
    name: "workMotivation",
    label: "What motivates you most at work?",
    isRequired: false,
  },
  {
    name: "workStylePreference",
    label: "How do you prefer to work? (Team/Independent)",
    isRequired: false,
  },
  {
    name: "preferredWorkEnvironment",
    label: "What kind of work environment suits you best?",
    isRequired: false,
  },
];

const Culture = ({profileData , setActiveTab}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isEditable, setIsEditable] = useState(true);
  const [addJobseekerCulture, { isLoading: isAdding }] =
    useAddJobseekerCultureMutation();

  // const { data: profileData, isLoading: isProfileLoading } =
  //   useGetJobseekerProfileQuery();

  // useEffect(() => {
  //   if (profileData?.data) {
  //     const {
  //       nextJobGoals = "",
  //       preferredWorkEnvironment = "",
  //       workMotivation = "",
  //       workStylePreference = "",
  //     } = profileData.data;

  //     reset({
  //       nextJobGoals,
  //       preferredWorkEnvironment,
  //       workMotivation,
  //       workStylePreference,
  //     });
  //     setIsEditable(false); // 👈 make it editable again on load
  //   }
  // }, [profileData, reset]);


  //reset the form 
    useEffect(() => {
      if (
        profileData.workMotivation   ||
        profileData.workStylePreference ||
        (profileData.preferredWorkEnvironment && profileData.nextJobGoals)
      ) {
        setIsEditable(false);
        reset({
          nextJobGoals: profileData.nextJobGoals || "",
          workMotivation: profileData.workMotivation || "",
          workStylePreference: profileData.workStylePreference || "",
          preferredWorkEnvironment: profileData.preferredWorkEnvironment || "",
        });
      } else {
        setIsEditable(true);
        reset({
          nextJobGoals: "",
          workMotivation: "",
          workStylePreference: "",
          preferredWorkEnvironment: "",
        });
      }
    }, [profileData, reset]);

  const onSubmit = async (data) => {
    try {
      await addJobseekerCulture(data).unwrap();
      toast.success("Culture Added Successfully");
      setIsEditable(false);
      setActiveTab("Overview");
    } catch (err) {
      console.error("Error while sending culture data: ", err);
      toast.error("Something went wrong, try again!");
    }
  };

  const handleEdit = () => {
    toast("You can now edit your culture preferences");
    setIsEditable(true);
  };

  if (isAdding ) return <Loader />;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="w-auto h-full bg-white border border-[#E7E7F1] rounded-[10px] p-6 overflow-y-auto">
        <div className="flex flex-col gap-y-4">
          {cultureQuestions.map((question, idx) => (
            <div key={idx} className="flex flex-col gap-y-1">
              <label
                htmlFor={question.name}
                className="text-sm text-lightgray-text font-semibold"
              >
                {question.label}
              </label>
              <input
                type="text"
                id={question.name}
                {...register(
                  question.name,
                  question.isRequired
                    ? { required: "This field is required" }
                    : {}
                )}
                readOnly={!isEditable}
                className={`border rounded-[7px] border-lightgray-icon py-2 px-4 outline-none ${
                  !isEditable ? "bg-gray-100 cursor-not-allowed" : ""
                }`}
              />
              {errors[question.name] && (
                <p className="text-red-500 text-sm">
                  {errors[question.name]?.message}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-x-4 mt-4">
          {/* {isEditable ? (
            <>
              <button type="submit" className="cta-btn py-2 px-4">
                Save
              </button>
              <button
                type="button"
                className="cta-btn py-2 px-4 cursor-pointer"
                onClick={() => {
                  setIsEditable(false);
                  reset(profileData?.data); // revert to original
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <p
              type="text"
              className="cta-btn py-2 px-4 cursor-pointer"
              onClick={() => setIsEditable(true)}
            >
              Edit
            </p>
          )} */}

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
      </form>
    </>
  );
};

export default Culture;
