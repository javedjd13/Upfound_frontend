import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { a } from "framer-motion/client";

const schema = Yup.object().shape({
  questions: Yup.array()
    .of(
      Yup.object().shape({
        question: Yup.string().required("Question is required"),
      })
    )
    .min(1, "At least one question is required"),
});

const defaultPlaceholders = [
  "What interests you about this role?",
  "What interests you about this role?",
  "What interests you about this role?",
];

const ApplicantQuestion = ({ jobData, setPreviewData, setActiveTab }) => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      questions: [{ question: "" }, { question: "" }, { question: "" }],
    },
    resolver: yupResolver(schema),
  });

  const { fields, append } = useFieldArray({
    control,
    name: "questions",
  });

  const onSubmit = (data) => {
    let allData = {};
    console.log("Submitted:", data);

    if (jobData) {
      allData = { ...jobData, ...data };
      setPreviewData(allData);
    } else {

      setActiveTab("overview");
    }

    console.log("all data : ", allData);

    // navigate("/job-final-preview");
  };

  const onSkip = () => {
    if(jobData){
      setPreviewData(jobData);
    }else {
      setActiveTab("overview");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white-100 p-6 rounded-[10px] border border-lightgray-200 container-shadow space-y-4"
    >
      {fields.map((field, index) => (
        <div key={field.id} className="space-y-1">
          <label className="block font-semibold text-[14px] leading-[100%] tracking-[0.02em] text-darkgray-300">
            Question {index + 1}
          </label>

          <input
            type="text"
            {...register(`questions.${index}.question`)}
            placeholder={defaultPlaceholders[index] || "Type your question"}
            className="w-full border rounded-[.4375rem] border-lightgray-100 px-3 py-2 text-[12px] font-semibold"
          />
          {errors.questions?.[index]?.question && (
            <p className="text-xs text-red-500 mt-1">
              {errors.questions[index].question.message}
            </p>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ question: "" })}
        className="font-[500] text-[12px] leading-[12px] tracking-[0%] font-sf-ui text-black-100 hover:underline mt-2"
      >
        + add more
      </button>

      <div className="flex justify-end gap-4 mt-6 text-base">
        <button
        onClick={onSkip}
          type="button"
          className="px-5 py-2  cta-btn leading-6 tracking-[-0.01em]"
        >
          Skip
        </button>
        <button
          type="submit"
          className="px-5 py-2 cta-btn leading-6 tracking-[-0.01em]"
        >
          Save & Proceed
        </button>
      </div>
    </form>
  );
};

export default ApplicantQuestion;
