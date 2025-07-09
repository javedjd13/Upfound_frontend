import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useUpdateJobMutation } from "../../../redux/apis/jobApi";
import { useCreateJobMutation } from "../../../redux/apis/jobApi";
import Loader from "../../common/Loader";
import { toast } from "react-hot-toast";
import { useLocation } from "react-router";

import { useState, useEffect } from "react";

// const schema = Yup.object().shape({
//   questions: Yup.array()
//     .of(
//       Yup.object().shape({
//         applicantQuestion: Yup.string().required("Question is required"),
//       })
//     )
//     .min(1, "At least one question is required"),
// });

const defaultPlaceholders = [
  "What interests you about this role?",
  "What interests you about this role?",
  "What interests you about this role?",
];

const ApplicantQuestion = ({ jobDataOfForm, setPreviewData, setActiveTab }) => {
  const navigate = useNavigate();
  // const jobData = useSelector((state) => state.job.jobData);
  const isEditing = useSelector((state) => state.handle.isEditing);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applicantQuestion: ["", "", ""], // array of strings
    },
    // resolver: yupResolver(schema),
  });

  // console.log("jobDataOfForm : ", jobDataOfForm);
  const location = useLocation();
  const postJobData = location.state;
  // const dispatch = useDispatch();
 

  const [createJob, { isLoading: createLoading }] = useCreateJobMutation();
  const [updateJob, { isLoading: updateLoading }] = useUpdateJobMutation();

  const isLoading = createLoading || updateLoading;

  useEffect(() => {
    if (postJobData?.applicantQuestion && isEditing) {
      reset({
        applicantQuestion: postJobData.applicantQuestion,
      });
    }
  }, [postJobData, reset]);

 

  const onSubmit = async (optionalData) => {
    if (!jobDataOfForm) {
      toast.error("First fill all the details of job");
      setActiveTab("overview");
      return;
    }

    const payload = {
      ...jobDataOfForm,
      ...optionalData,
    };

    console.log("final payload before calling api:", payload);

    try {
      let response;
      if (postJobData && isEditing) {
        console.log("Updating existing job");
        response = await updateJob({
          id: postJobData.id,
          ...payload,
        }).unwrap();
 

        toast.success("Job Updated Successfully");
      } else {
        console.log("Creating new job");
        response = await createJob(payload).unwrap();


        toast.success("Job Created Successfully");
      }



      navigate("/dashboard/manage-posted-jobs");
    } catch (err) {
      console.error("Error submitting:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const onSave = (data) => {
    // console.log("Onsubmt ka data : ", data)
    onSubmit(data);
  };

  const onSkip = () => {
    onSubmit({});
  };


  const { fields, append } = useFieldArray({
    control,
    name: "applicantQuestion",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append("");
      append("");
      append("");
    }
  }, [append, fields.length]);

  if (isLoading) return <Loader />;

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      className="bg-white-100 p-6 rounded-[10px] border border-lightgray-200 container-shadow space-y-4"
    >
      {fields.map((field, index) => (
        <div key={field.id} className="space-y-1">
          <label className="block font-semibold text-[14px] leading-[100%] tracking-[0.02em] text-darkgray-300">
            Question {index + 1}
          </label>

          <input
            type="text"
            {...register(`applicantQuestion.${index}`)}
            placeholder={defaultPlaceholders[index] || "Type your question"}
            className="w-full border rounded-[.4375rem] border-lightgray-100 px-3 py-2 text-[12px] font-semibold"
          />
          {errors.applicantQuestion?.[index] && (
            <p className="text-xs text-red-500 mt-1">
              {errors.applicantQuestion[index].message}
            </p>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => append("")}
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
