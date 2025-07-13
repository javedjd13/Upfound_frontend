import React from "react";
import { useForm } from "react-hook-form";
import { useAddJobseekerCultureMutation } from "../../redux/apis/profileApi";
import {toast} from 'react-hot-toast'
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

const Culture = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [addJobseekerCulture , {isLoading}] = useAddJobseekerCultureMutation();

  const onSubmit = async(data) => {
    console.log("data of culture: ", data);

    try{
      await addJobseekerCulture(data).unwrap();
      toast.success("Culture Added Successfully")
      

    }catch(err){
      console.error("Error while sending cultures data : ", err);
      toast.error("Something went wrong , try again!")
    }

  }

  if(isLoading) return <Loader/>

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-6">
      <div className="flex flex-col gap-y-4">
        {/* ------ all questions------ */}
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
              // {...register(question.name, {
              //   required: question.isRequired,
              //   message: "This field is required",
              // })}
              {...register(
                question.name,
                question.isRequired
                  ? { required: "This field is required" }
                  : {}
              )}
              className="border rounded-[7px] border-lightgray-icon py-2 px-4 outline-none"
            />

            {errors[question.name] && question.isRequired && (
              <p className="text-red-500 text-sm">
                {errors[question.name].message}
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

export default Culture;
