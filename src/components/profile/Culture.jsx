import React from "react";
import { useForm } from "react-hook-form";

const cultureQuestions = [
  {
    name: "nextJob",
    label: "What are you looking for in your next job?",
  },
  {
    name: "motivation",
    label: "What motivates you most at work?",
  },
  {
    name: "workStyle",
    label: "How do you prefer to work? (Team/Independent)",
  },
  {
    name: "workEnvironment",
    label: "What kind of work environment suits you best?",
  },
];

const Culture = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <form className="flex flex-col gap-y-6">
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
              {...register(question.name, {
                required: "This field is required",
              })}
              className="border rounded-[7px] border-lightgray-icon py-2 px-4 outline-none"
            />

            {errors[question.name] && (
              <p className="text-red-500 text-sm">
                {errors[question.name].message}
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

export default Culture;
