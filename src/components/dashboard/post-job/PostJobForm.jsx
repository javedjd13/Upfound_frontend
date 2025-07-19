import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import ApplicantQuestion from "./ApplicantQuestion";
import PreviewJob from "./PreviewJob";
import { useLocation } from "react-router";
import { useSelector } from "react-redux";
// import { useCreateJobMutation } from "../../../redux/apis/jobApi";
// import { useUpdateJobMutation } from "../../../redux/apis/jobApi";
// import { setJobData } from "../../../redux/slices/jobSlice";
// import Loader from "../../common/Loader";
// import { toast } from "react-hot-toast";
// import Applicant_Questions_Form from "../applicant-questions-form/Applicant_Questions_Form"; // keep as-is

const validationSchema = Yup.object().shape({
  jobRole: Yup.string().required("Job jobRole is required"),
  jobDescription: Yup.string().min(10).required("Description is required"),
  typeOfPosition: Yup.string().required("Position Type is required"),
  workMode: Yup.string().required("Select a work mode"),
  jobLocation: Yup.string().required("Select a job location"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  pinCode: Yup.string()
    .matches(/^[1-9][0-9]{5}$/, "Invalid pin code")
    .required("Pin code is required"),
  country: Yup.string().required("Country is required"),
  workExperience: Yup.string()
    // .min(0, "Must be 0 or more")
    .required("Experience is required"),
  salaryFrom: Yup.number().required("Salary required"),
  salaryTo: Yup.number()
    // .moreThan(Yup.ref("salaryFrom"), "Must be greater than min")
    .required("Salary required"),
  equityFrom: Yup.number()
    // .lessThan(Yup.ref("equityTo"), "Must be less than max")
    .required("Equity Min is required"),
  equityTo: Yup.number()
    // .moreThan(Yup.ref("equityFrom"), "Must be greater than min")
    .required("Equity Max is required"),
  // skills: Yup.string().required("Skills is required"),
});

const defaultValues = {
  jobRole: "",
  jobDescription: "",
  typeOfPosition: "",
  workMode: "",
  jobLocation: "",
  city: "",
  state: "",
  pinCode: "",
  country: "",
  workExperience: "",
  salaryFrom: "",
  salaryTo: "",
  equityFrom: "",
  equityTo: "",
  skills: [],
};

const PostJobForm = () => {


  const WORK_MODES = [
    { label: "Remote", value: "Remote" },
    { label: "Hybrid", value: "Hybrid" },
    { label: "Onsite", value: "Onsite" },
  ];
  // const POSITION_TYPE = [
  //   { label: "Interns", value: "Interns" },
  //   { label: "Full-Time Team", value: "Full-Time Team" },
  //   { label: "Co-Founders", value: "Co-Founders" },
  //   { label: "Freelancers", value: "Freelancers" },
  //   { label: "Advisors / Mentors", value: "Advisors / Mentors" },
  // ];

   const POSITION_TYPE = [
    { value: "Internships", label: "Internships" },
    { value: "Full-time", label: "Full-time" },
    { value: "Freelance", label: "Freelance" },
    { value: "Part-Time", label: "Part-Time" },
    { value: "Co-Founder", label: "Co-Founder" },
  ];

  const experienceOptions = [
    { value: "Fresher", label: "Fresher" },
    { value: "Experienced – 1 Year", label: "Experienced – 1 Year" },
    { value: "Experienced – 2 Years", label: "Experienced – 2 Years" },
    { value: "Experienced – 3 Years", label: "Experienced – 3 Years" },
    { value: "Experienced – 4 Years", label: "Experienced – 4 Years" },
    { value: "Experienced – 5+ Years", label: "Experienced – 5+ Years" },
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const isEditing = useSelector((state) => state.handle.isEditing);

  const location = useLocation();
  const postJobData = location.state;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [previewData, setPreviewData] = useState(null);
  const [jobData, setJobData] = useState(null);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  // const [createJob, { isLoading: createLoading }] = useCreateJobMutation();
  // const [updateJob, { isLoading: updateLoading }] = useUpdateJobMutation();

  // const isLoading = createLoading || updateLoading;

  useEffect(() => {
    if (postJobData && isEditing) {
      reset({
        ...postJobData,
        skills: postJobData?.skills?.length > 0 ? postJobData?.skills : [""],
      });
      setSkills(postJobData?.skills || []);
    }
  }, [postJobData, location, isEditing]);

  


  const onSubmit = async (values) => {
    console.log("Submitted values:", values);

    if (skills.length === 0) {
      alert("Please add at least one skill");
      return;
    }

    const payload = { ...values, skills };
    console.log("Final payload:", payload);

    setJobData(payload);
    setActiveTab("applicant");

    // try {
    //   let response;
    //   if (postJobData && isEditing) {
    //     console.log("Updating existing job");
    //     response = await updateJob({
    //       id: postJobData.id,
    //       ...payload,
    //     }).unwrap();
    //     dispatch(setJobData(response?.data));
    //     setHasSubmitted("updated");
    //   } else {
    //     console.log("Creating new job");
    //     response = await createJob(payload).unwrap();
    //     dispatch(setJobData(response?.data));
    //     setHasSubmitted("created");
    //   }

    //   // console.log("API Response:", response);

    //   setActiveTab("applicant");

    // } catch (err) {
    //   console.error("Error submitting:", err);
    //   toast.error("Something went wrong. Please try again.");
    // }
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();

    if (
      trimmed &&
      !skills.map((s) => s.toLowerCase()).includes(trimmed.toLowerCase())
    ) {
      setSkills([...skills, trimmed]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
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
             
              step="any"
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

  // if (isLoading) return <Loader />;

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
              <h2 className="text-[24px] leading-[100%] tracking-[0.02em] font-semibold font-sfdisplay text-lightgray-text mb-2">
                Job Details
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 p-4 border-1 border-lightgray-200 rounded-[.625rem] text-sm font-semibold text-lightgray-text-2"
              >
                {renderInput("Job Role", "jobRole")}
                {renderTextarea("Job Description", "jobDescription")}
                {renderSelect(
                  "Type of Position",
                  "typeOfPosition",
                  POSITION_TYPE
                )}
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
                  "workExperience",
                  experienceOptions
                )}

                {renderRangeGroup("Salary Range", "salaryFrom", "salaryTo")}
                {renderRangeGroup("Equity Range", "equityFrom", "equityTo")}
                {/* {renderInput("Skills", "skills")} */}
                <div className="w-full">
                  <label className="block mb-1 text-[14px] font-semibold text-lightgray-text">
                    Skills
                  </label>

                  <div
                    className="w-full border border-white-400 rounded-[.4375rem] p-2 flex flex-wrap items-center gap-2 min-h-[44px]"
                    onClick={() =>
                      document.getElementById("skill-input")?.focus()
                    }
                  >
                    {skills.map((skill, index) => (
                      <div
                        key={index}
                        className="bg-[#FFF5F2] border border-[#FFC099] text-[#575757] px-3 py-[3px] rounded-[5px] text-sm font-medium flex items-center gap-2"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(index)}
                          className="text-sm font-bold text-[#575757] hover:text-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    <input
                      id="skill-input"
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        (e.preventDefault(), handleAddSkill())
                      }
                      placeholder="Type skill and press Enter"
                      className="flex-1 min-w-[120px] border-none focus:outline-none text-sm font-semibold bg-transparent border
                      "
                    />
                  </div>

                  {errors.skills && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.skills.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-4 text-base">
                  {/* <button
                    type="button"
                    onClick={() => {
                      reset();
                      setSkills([]);
                      setSkillInput("");
                    }}
                    className="px-6 py-2  cta-btn  leading-[24px] tracking-[-0.01em]"
                  >
                    Delete
                  </button> */}

                  <button
                    type="submit"
                    className="px-6 py-2 cta-btn leading-[24px] tracking-[-0.01em]"
                  >
                    Next
                  </button>
                </div>
              </form>
            </>
          ) : (
            <ApplicantQuestion
              jobDataOfForm={jobData}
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
