import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useState } from "react";
import ApplicantQuestion from "./ApplicantQuestion";
import PreviewJob from "./PreviewJob";
// import Applicant_Questions_Form from "../applicant-questions-form/Applicant_Questions_Form"; // keep as-is

const validationSchema = Yup.object().shape({
  role: Yup.string().required("Job role is required"),
  jobDescription: Yup.string().min(10).required("Description is required"),
  positionType: Yup.string().required("Position Type is required"),
  workMode: Yup.string().required("Select a work mode"),
  jobLocation: Yup.string().required("Select a job location"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  pinCode: Yup.string()
    .matches(/^[1-9][0-9]{5}$/, "Invalid pin code")
    .required("Pin code is required"),
  country: Yup.string().required("Country is required"),
  // experience: Yup.number()
  //   .min(0, "Must be 0 or more")
  //   .required("Experience is required"),
  minSalary: Yup.number().required("Min salary required"),
  maxSalary: Yup.number()
    .moreThan(Yup.ref("salaryMin"), "Must be greater than min")
    .required("Max salary required"),
  minEquity: Yup.number()
    .lessThan(Yup.ref("equityMax"), "Must be less than max")
    .required("Equity Min is required"),
  maxEquity: Yup.number()
    .moreThan(Yup.ref("equityMin"), "Must be greater than min")
    .required("Equity Max is required"),
  skills: Yup.string().required("Skills is required"),
});

const defaultValues = {
  role: "",
  jobDescription: "",
  positionType: "",
  workMode: "",
  jobLocation: "",
  city: "",
  state: "",
  pinCode: "",
  country: "",
  jobExperience: "",
  minSalary: "",
  maxSalary: "",
  minEquity: "",
  maxEquity: "",
  skills: "",
};

const PostJobForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const [activeTab, setActiveTab] = useState("overview");
  const [previewData, setPreviewData] = useState(null);
  const [jobData , setJobData] = useState(null)

  const WORK_MODES = [
    { label: "Remote", value: "remote" },
    { label: "Hybrid", value: "hybrid" },
    { label: "In-Office", value: "in_office" },
  ];

  const experienceOptions = [
    { value: "1 - 2 years", label: "1 - 2 years" },
    { value: "2 - 4 years", label: "2 - 4 years" },
  ];
  const onSubmit = (values) => {
    console.log("Submitted values:", values);
    setJobData(values);
    setActiveTab("applicant");
    // setPreviewData(values);
  };

  const renderInput = (label, name, type = "text", placeholder = "") => (
    <div className="w-full">
      <label className="block mb-1 text-[14px] leading-[100%] tracking-[0.02em] font-semibold  text-lightgray-text">
        {label}
      </label>
      <input
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className={`w-full border border-white-400 rounded-[.4375rem] p-2 text-sm font-semibold  ${
          errors[name] ? "border-white-400" : "border-white-400"
        }`}
      />
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );

  const renderTextarea = (label, name, rows = 4) => (
    <div className="w-full">
      <label className="block mb-1 text-[14px] leading-[100%] tracking-[0.02em] font-semibold text-lightgray-text">
        {label}
      </label>

      <textarea
        {...register(name)}
        rows={rows}
        className={`w-full border border-white-400 rounded-[.4375rem] p-2 ${
          errors[name] ? "border-white-400" : "border-white-400"
        }`}
      />
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );

  const renderSelect = (label, name, options) => (
    <div className="w-full">
      <label className="block mb-1 text-[14px] leading-[100%] tracking-[0.02em] font-semibold text-lightgray-text">
        {label}
      </label>

      <select
        {...register(name)}
        className={`w-full border border-white-400 rounded-[.4375rem] p-2 drop text-sm  ${
          errors[name] ? "border-white-400" : "border-white-400"
        }`}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );

  const renderRangeGroup = (label, nameMin, nameMax) => (
    <div className="w-full">
      <label className="block mb-1 text-[14px] leading-[100%] tracking-[0.02em] font-semibold text-lightgray-text">
        {label}
      </label>

      <div className="grid grid-cols-2 gap-4">
        {[
          { name: nameMin, placeholder: "Min" },
          { name: nameMax, placeholder: "Max" },
        ].map(({ name, placeholder }) => (
          <div key={name}>
            <input
              type="number"
              {...register(name)}
              placeholder={placeholder}
              className={`w-full border rounded-[.4375rem] p-2 focus:outline-none ${
                errors[name] ? "border-white-400" : "border-white-400"
              }`}
            />
            {errors[name] && (
              <p className="text-red-500 text-xs mt-1">
                {errors[name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full mx-auto space-y-6 bg-white-100 p-6 rounded-[20px] container-shadow">
      {previewData ? (
        <PreviewJob previewData={previewData} setPreviewData={setPreviewData} />
      ) : (
        <div className="flex flex-col">
          {/* Tabs */}
          <div className="w-full mx-auto mb-6">
            <div className="flex text-sm font-medium gap-x-8">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`pt-3 pb-1  - border-b-[3px] ${
                  activeTab === "overview"
                    ? "border-orange-200 text-lightgray-text"
                    : "border-transparent text-lightgray-text-3"
                } hover:text-darkgray-500 text-[16px] leading-[100%] tracking-[0em] font-medium font-sfdisplay`}
              >
                Overview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("applicant")}
                className={`pt-3 pb-1  - border-b-[3px]  ${
                  activeTab === "applicant"
                    ? "border-orange-200 text-lightgray-text"
                    : "border-transparent text-lightgray-text-3"
                } hover:text-darkgray-500 text-[16px] leading-[100%] tracking-[0em] font-medium font-sfdisplay`}
              >
                Applicant Questions
              </button>
            </div>
          </div>

          {/* Content Area */}
          {activeTab === "overview" ? (
            <>
              <h2 className="text-[24px] leading-[100%] tracking-[0.02em] font-semibold font-sfdisplay text-lightgray-text">
                Job Details
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 p-4 border-1 border-lightgray-200 rounded-[.625rem] text-sm font-semibold text-lightgray-text-2"
              >
                {renderInput("Job Role", "role")}
                {renderTextarea("Job Description", "jobDescription")}
                {renderInput("Type of Position", "positionType")}
                {renderSelect("Work Mode", "workMode", WORK_MODES)}
                {renderInput("Job Location", "jobLocation")}
                <div className="grid grid-cols-4 gap-4">
                  {renderInput("City", "city")}
                  {renderInput("State", "state")}
                  {renderInput("Pin Code", "pinCode")}
                  {renderInput("Country", "country")}
                </div>
                {/* {renderInput("Work Experience (in years)", "experience", "number")} */}
                {renderSelect(
                  "Work Experience (in years)",
                  "jobExperience",
                  experienceOptions
                )}

                {renderRangeGroup("Salary Range", "minSalary", "maxSalary")}
                {renderRangeGroup("Equity Range", "minEquity", "maxEquity")}
                {renderInput("Skills", "skills")}

                <div className="flex justify-end gap-4 text-base">
                  <button
                    type="button"
                    onClick={() => reset()}
                    className="px-6 py-2  cta-btn  leading-[24px] tracking-[-0.01em]"
                  >
                    Delete
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2 cta-btn leading-[24px] tracking-[-0.01em]"
                  >
                    Publish
                  </button>
                </div>
              </form>
            </>
          ) : (
            <ApplicantQuestion
              jobData={jobData}
              setPreviewData={setPreviewData}
              setActiveTab={setActiveTab}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PostJobForm;
