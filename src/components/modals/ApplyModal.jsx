// import React from "react";
// import { useParams } from "react-router";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import { FiUpload } from "react-icons/fi";
// import { SiTicktick } from "react-icons/si";
// import { useNavigate } from "react-router";

// const ApplyModal = ({ isOpen, onClose }) => {

//   const navigate = useNavigate();
//   const { startupId, jobId } = useParams();
//   const [status, setStatus] = useState("processing");
//   const [isLoading, setIsLoading] = useState(false);

//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState();
//   const [roleInterest, setRoleInterest] = useState("");
//   const [error, setError] = useState({
//     roleInterest: "",
//     file: "",
//   });

//   const handleFileChange = async (e) => {
//     const uploadedFile = e.target.files[0];
//     setError((prev) => ({ ...prev, file: "" }));

//     if (!uploadedFile) return;

//     const allowedTypes = [
//       "application/pdf",
//       "application/msword",
//       "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//       "text/plain",
//     ];

//     if (!allowedTypes.includes(uploadedFile.type)) {
//       setMessage("Invalid file type. Only PDF, DOC, DOCX, and TXT allowed.");
//       return;
//     }

//     setFile(uploadedFile);
//   };

//   const handleSubmit = async (e) => {

//     e.preventDefault();
//     if (!roleInterest) {
//       setError((prev) => ({ ...prev, roleInterest: "roleInterest field is required." }));
//       return;
//     }else {
//       setError((prev) => ({ ...prev, roleInterest: "" }));
//     }
//     if (!file) {
//       setError((prev) => ({ ...prev, file: "Resume file is required." }));
//       return;
//     }else{
//       setError((prev) => ({ ...prev, file: "" }));
//     }

//     setError({ roleInterest: "", file: "" });
//     setMessage("Uploading...");
//     setStatus("submitted");
//     // 👉 Replace with your backend endpoint
//     const formData = new FormData();
//     formData.append("resume", file);
//     formData.append("roleInterest", roleInterest);
//     formData.append("startupId", startupId);
//     formData.append("jobId", jobId);
//     try {
//       setIsLoading(true);
//       // const res = await fetch("http://localhost:5000/apply-job", {
//       //   method: "POST",
//       //   body: formData,
//       // });

//       setMessage("Application submitted successfully!");

//       // const result = await res.json();
//       // if (res.ok) {
//       //   setMessage("Application submitted successfully!");
//       //   setStatus("submitted");
//       // } else {
//       //   setMessage(result.message || "Application failed.");
//       // }
//       setIsLoading(false);
//       // navigate("/your-jobs/my-applications");
//     } catch (error) {

//       setMessage("Application failed. Please try again.");

//       // console.error(error);

//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       onClick={onClose}
//       className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal"
//     >
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: -30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: -30 }}
//         transition={{ duration: 0.2, ease: "easeInOut" }}
//         onClick={(e) => e.stopPropagation()}
//         className=" bg-white rounded-[30px] text-center w-[425px]  modal-shadow"
//       >
//         {status !== "submitted" ? (
//           <div className=" flex flex-col g w-full">
//             <div className="rounded-t-[30px] bg-black-100 text-white-100 text-2xl font-medium py-7 px-6 flex items-center justify-center">
//               <p>Apply To This Role</p>
//             </div>
//             <form
//               onSubmit={handleSubmit}
//               className="w-full pt-8 pb-12 px-6 flex flex-col gap-y-3"
//             >
//               {/* ------- roleInterest -- */}

//               <label className="flex flex-col gap-y-2">
//                 <p className="font-semibold text-[15px]" id="roleInterest">
//                   What roleInterests you about working for this company?
//                 </p>
//                 <textarea
//                   type="text"
//                   name="roleInterest"
//                   id="roleInterest"
//                   value={roleInterest}
//                   className="w-full h-[120px] border border-lightgray-text bg-white-200 rounded-lg px-4 text-sm  py-2 outline-none"
//                   onChange={(e) => {
//                     setRoleInterest(e.target.value);
//                     setError((prev) => ({ ...prev, roleInterest: "" }));
//                   }}
//                 />
//                 {error.roleInterest && (
//                   <p className="text-sm text-red-500">{error.roleInterest}</p>
//                 )}
//               </label>

//               {/* ------- resume upload -- */}
//               <label
//                 htmlFor="file-upload"
//                 className=" border-2 border-dashed border-lightgray-100 h-[160px] cursor-pointer flex flex-col gap-y-2 justify-center items-center"
//               >
//                 {file ? (
//                   <div className="flex flex-col justify-center items-center gap-y-2">
//                     <p className="text-sm text-gray-700">
//                       <strong>Selected file:</strong> {file.name}
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="flex flex-col justify-center items-center gap-y-2">
//                     <span className="text-2xl text-lightgray-100">
//                       <FiUpload />
//                     </span>

//                     <span className="text-base text-blue-800 font-medium">
//                       Upload your updated Resume, CV
//                     </span>
//                   </div>
//                 )}
//                 {error.file && (
//                   <p className="text-sm text-red-500">{error.file}</p>
//                 )}
//                 {message && (
//                   <p
//                     className={`text-sm ${
//                       message.includes("success")
//                         ? "text-green-600"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {message}
//                   </p>
//                 )}

//                 {/* {error && (
//                   <p
//                     className={`text-sm ${
//                       errors.includes("success")
//                         ? "text-green-600"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {message}
//                   </p>
//                 )} */}

//                 <input
//                   id="file-upload"
//                   type="file"
//                   accept=".pdf,.doc,.docx,.txt"
//                   className="hidden"
//                   onChange={handleFileChange}
//                 />
//               </label>

//               {/* ---- submit btn --- */}
//               <div className="flex items-center justify-center ">
//                 <button
//                   type="submit"
//                   className="cta-btn py-3 px-4 mmk text-center w-[80%] flex items-center justify-center"
//                 >
//                   {
//                     isLoading ? (
//                       <div className="mini-spinner"></div>
//                     ) : (
//                       "Submit Application"
//                     )
//                   }
//                 </button>
//               </div>
//             </form>
//           </div>
//         ) : (
//           <div
//           onClick={()=> navigate("/your-jobs/my-applications") }
//           className="flex flex-col gap-y-4 py-10 px-6  items-center cursor-pointer">
//             <span className="text-4xl text-green-600">
//               <SiTicktick />
//             </span>
//             <span className="text-lg font-bold text-balck">Your application has been submitted</span>
//           </div>
//         )}
//       </motion.div>
//     </motion.div>
//   );
// };

// export default ApplyModal;
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { FiUpload } from "react-icons/fi";
import { SiTicktick } from "react-icons/si";
import { useEffect, useState } from "react";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import { useApplyJobMutation } from "../../redux/apis/jobApi";
import { toast } from "react-hot-toast";

const ApplyModal = ({ onClose, jobData }) => {
  // const { startupId, jobId } = useParams();
  const navigate = useNavigate();

  // console.log("jobdata id : ", jobData);

  const { data: jobseekerProfile } = useGetJobseekerProfileQuery();
  const [applyJob] = useApplyJobMutation();

  // const questions = [
  //   "Why are you interested in this role?",
  //   "What makes you a good fit?",
  //   "Where do you see yourself in 2 years?",
  // ];

  const [step, setStep] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]); // Initialize with empty array to match questions length l
  const [file, setFile] = useState(null);
  const [existingFileUrl, setExistingFileUrl] = useState(null);
  const [error, setError] = useState({ file: "", answers: "" });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState("processing");
  const [submitErrorVisible, setSubmitErrorVisible] = useState(false);

  useEffect(() => {
    if (jobData?.applicantQuestion) {
      const filteredQuestions = jobData.applicantQuestion.filter(
        (q) => q.trim() !== ""
      );
      setQuestions(filteredQuestions);
      setAnswers(new Array(filteredQuestions.length).fill(""));
    }
  }, [jobData]);

  useEffect(() => {
    if (jobseekerProfile?.data?.documentUrl) {
      setExistingFileUrl(jobseekerProfile?.data?.documentUrl);
    }
  }, [jobseekerProfile]);

  const handleAnswerChange = (e) => {
    const updated = [...answers];
    updated[step] = e.target.value;
    setAnswers(updated);
  };

  const handleFileChange = (e) => {
    if (step < questions.length) return;

    if (existingFileUrl) {
      setExistingFileUrl(null);
    }

    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (!allowedTypes.includes(uploadedFile.type)) {
      setMessage("Invalid file type. Only PDF, DOC, DOCX, and TXT allowed.");
      return;
    }

    setFile(uploadedFile);
    setError((prev) => ({ ...prev, file: "" }));
  };

  // const handleDeleteFile = () => {
  //   setFile(null);
  // };

  const handleNext = () => {
    if (!answers[step]) {
      setError((prev) => ({ ...prev, answers: "This field is required." }));
      return;
    }
    setError({ ...error, answers: "" });
    setStep((prev) => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitErrorVisible(true);

    if (!file && !existingFileUrl) {
      setError((prev) => ({ ...prev, file: "Resume file is required." }));
      return;
    }

    // console.log("file : ", file);

    try {
      setIsLoading(true);

      if (file) {
        const formData = new FormData();
        formData.append("resume", file);
        formData.append("answer", JSON.stringify(answers)); // answers is array of strings

        if (formData) {
          console.log("Sending as FormData:", formData);
        }
        await applyJob({
          id: jobData._id,
          data: formData,
        }).unwrap();
      } else {
        // Send JSON when using existing resume URL
        const payload = {
          resumeUrl: existingFileUrl,
          answer: answers, // already array
        };

        // console.log("Sending as JSON:", payload);

        await applyJob({
          id: jobData._id,
          data: payload,
        }).unwrap();
      }

      toast.success("Application Submitted Successfully");
      setStatus("submitted");

      setTimeout(() => {
        navigate("/my-applications");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError((prev) => ({ ...prev, submit: "Submission failed." }));
      toast.error("Please Try again");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60 "
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[30px] w-[425px] pb-6"
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: -30 }}
        transition={{ duration: 0.2 }}
      >
        {status === "submitted" ? (
          <div
            onClick={() => navigate("/my-applications")}
            className="flex flex-col items-center gap-y-4 py-10 px-6 cursor-pointer"
          >
            <span className="text-4xl text-green-600">
              <SiTicktick />
            </span>
            <p className="text-lg font-bold text-black">
              Your application has been submitted
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-y-4 ">
            <div className="py-4 px-6  border rounded-t-[30px] bg-black-100">
              <h2 className="text-center  text-xl pb-2 font-semibold text-white ">
                Apply To This Role
              </h2>
            </div>

            <div className="flex flex-col gap-y-4 px-6">
              <div
                className={`relative w-full h-[260px] overflow-hidden  flex flex-col justify-between pt-2 ${
                  step === questions.length ? "hidden" : ""
                }`}
              >
                <p className="text-sm font-semibold">{`Question ${
                  step + 1
                } of ${questions.length}`}</p>
                <AnimatePresence mode="wait">
                  {step < questions.length ? (
                    <motion.div
                      key={step}
                      initial={{ x: 200, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -200, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute top-10 left-0 w-full h-[200px]"
                    >
                      <label className="flex flex-col gap-y-2">
                        <p className="font-semibold text-[15px]">
                          {questions[step]}
                        </p>
                        <textarea
                          value={answers[step]}
                          onChange={handleAnswerChange}
                          className="border border-gray-300 rounded-lg px-4 py-2 h-[8.125rem] text-sm outline-none"
                        />
                        {error.answers && (
                          <p className="text-sm text-red-500">
                            {error.answers}
                          </p>
                        )}
                      </label>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-0 left-0 w-full flex items-center justify-center"
                    >
                      <p className="text-sm text-gray-500 italic">
                        All questions answered.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex justify-end">
                  {step <= questions.length && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className=" cta-btn px-3 py-1 w-max"
                    >
                      Next
                    </button>
                  )}
                </div>
              </div>

              {/* Resume Upload UI */}
              {existingFileUrl || file ? (
                <div
                  className={`flex flex-col items-center border-2 border-dashed border-gray-300 rounded-xl py-6 px-4 text-center
                  ${
                    step !== questions.length
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }
              `}
                >
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
                    alt="PDF Icon"
                    className="w-10 h-10"
                  />
                  <p className="text-sm mt-2">
                    {file?.name || "Already uploaded resume"}
                  </p>
                  <div className="flex gap-8 mt-4">
                    <label
                      htmlFor="file-upload"
                      className="text-blue-600 cursor-pointer text-sm font-medium"
                    >
                      {file ? "Upload New Resume" : "Replace Resume"}
                    </label>
                    <button
                      type="button"
                      className="text-red-600 text-sm font-medium"
                      onClick={() => {
                        setFile(null);
                        setExistingFileUrl(null);
                      }}
                    >
                      Delete Resume
                    </button>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              ) : (
                <label
                  htmlFor="file-upload"
                  className={`border-2 border-dashed rounded-xl border-gray-300 h-[160px] flex flex-col justify-center px-4 items-center gap-y-2 cursor-pointer ${
                    step < questions.length
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                >
                  <span className="text-2xl text-gray-400">
                    <FiUpload />
                  </span>
                  <span className="text-base text-blue-800 font-medium">
                    Upload your updated Resume, CV
                  </span>
                  {step < questions.length && (
                    <span className="text-sm text-gray-400">
                      Please answer all questions to enable upload.
                    </span>
                  )}
                  <input
                    id="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={step < questions.length}
                  />
                </label>
              )}

              {submitErrorVisible && error.file && (
                <p className="text-sm text-red-500">{error.file}</p>
              )}

              {/* <div className="flex justify-center pt-4">
              {step === questions.length ?
                <button
                  type="submit"
                  className="cta-btn w-full justify-center py-2"
                >
                  {isLoading ? (
                    <div className="mini-spinner" />
                  ) : (
                    "Submit Application"
                  )}
                </button>
              : (
                <button
                  type="button"
                  className="cta-btn w-full py-2 justify-center"
                  onClick={handleNext}
                >
                  Next
                </button>
              ) }
            </div> */}

              <div className="w-fulll flex justify-center">
                <button
                  type="submit"
                  disabled={
                    step !== questions.length || !questions.length === 0
                  }
                  className={` px-4 py-2
                    ${isLoading ? "cursor-not-allowed" : "cta-btn"}
                  ${
                    step !== questions.length
                      ? "opacity-40 pointer-events-none"
                      : "opacity-100"
                  }
                  `}
                >
                  {isLoading ? <div className="mini-spinner"></div> : "Submit"}
                </button>
              </div>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
};

export default ApplyModal;

// import { useParams, useNavigate } from "react-router";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiUpload } from "react-icons/fi";
// import { SiTicktick } from "react-icons/si";
// import { useEffect, useState } from "react";
// import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

// const ApplyModal = ({ isApplyId, jobData, onClose }) => {
//   const { startupId, jobId } = useParams();
//   const navigate = useNavigate();
//   const { data: jobseekerProfile, isLoading: isProfileLoading } =
//     useGetJobseekerProfileQuery();

//   const [questions, setQuestions] = useState(jobData?.applicantQuestion || []);
//   const [answers, setAnswers] = useState(
//     new Array(jobData?.applicantQuestion?.length || 0).fill("")
//   );
//   const [step, setStep] = useState(0);
//   const [direction, setDirection] = useState(1);

//   const [file, setFile] = useState(null);
//   const [existingFileUrl, setExistingFileUrl] = useState(null);

//   const [errors, setErrors] = useState({});
//   const [status, setStatus] = useState("processing");
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     if (jobseekerProfile?.data) {
//       console.log("exsiit url :", jobseekerProfile.data.documentUrl);
//       setExistingFileUrl(jobseekerProfile.data.documentUrl || null);
//     }
//   }, [jobseekerProfile]);

//   // useEffect(() => {
//   //   return () => {
//   //     if (file) URL.revokeObjectURL(file);
//   //   };
//   // }, [file]);

//   const handleAnswerChange = (e) => {
//     const updated = [...answers];
//     updated[step] = e.target.value;
//     setAnswers(updated);
//   };

// const handleNext = () => {
//   if (questions.length === 0) {
//     // no questions, go to resume
//     setStep(questions.length);
//   } else if (!answers[step]?.trim()) {
//     setErrors((prev) => ({ ...prev, answers: "This field is required." }));
//   } else {
//     setErrors((prev) => ({ ...prev, answers: "" }));
//     setStep(step + 1);
//   }
// };

//   const handlePrevious = () => {
//     setDirection(-1);
//     setStep(step - 1);
//   };

//   const handleFileChange = (e) => {
//     const selected = e.target.files[0];
//     if (!selected) return;

//     const allowed = [
//       "application/pdf",
//       "application/msword",
//       "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//       "text/plain",
//     ];
//     if (!allowed.includes(selected.type)) {
//       setErrors({ ...errors, file: "Invalid file type." });
//       return;
//     }
//     setFile(selected);
//     setExistingFileUrl(null);
//     setErrors({});
//   };

//  const handleSubmit = async (e) => {
//    e.preventDefault();

//    if (!file && !existingFileUrl) {
//      setErrors({ ...errors, file: "Resume file is required." });
//      return;
//    }

//    const formData = new FormData();
//    if (file) formData.append("resume", file);
//    else formData.append("resumeUrl", existingFileUrl);

//    formData.append("answers", JSON.stringify(answers)); // <== this sends as array

//    try {
//      setIsLoading(true);
//      console.log("FormData:", formData);
//      // your API call here
//      setStatus("submitted");
//    } catch {
//      setErrors({ ...errors, submit: "Submission failed." });
//    } finally {
//      setIsLoading(false);
//    }
//  };

//   return (
//     <motion.div
//       className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/60"
//       onClick={onClose}
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//     >
//       <motion.div
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-[30px] w-[400px] p-6"
//         initial={{ scale: 0.8, opacity: 0, y: -30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: -30 }}
//         transition={{ duration: 0.2 }}
//       >
//         {status === "submitted" ? (
//           <div
//             onClick={() => navigate("/your-jobs/my-applications")}
//             className="flex flex-col items-center gap-y-4 py-8 cursor-pointer"
//           >
//             <span className="text-4xl text-green-600">
//               <SiTicktick />
//             </span>
//             <p className="text-lg font-bold">
//               Your application has been submitted
//             </p>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//             <h2 className="text-center font-semibold text-xl">
//               Apply To This Role
//             </h2>

//             {isProfileLoading ? (
//               <p className="text-center text-gray-400">Loading...</p>
//             ) : !questions.length || step >= questions.length ? (
//               <>
//                 {/* DIRECTLY SHOW RESUME IF NO QUESTIONS */}
//                 {existingFileUrl || file ? (
//                   <div className="flex flex-col items-center border-2 border-dashed border-gray-300 rounded-xl py-6">
//                     <img
//                       src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
//                       alt="Resume"
//                       className="w-10 h-10"
//                     />
//                     <p className="text-sm mt-2">
//                       {file?.name || "Already uploaded resume"}
//                     </p>
//                     <div className="flex gap-6 mt-3">
//                       <label
//                         htmlFor="file-upload"
//                         className="text-blue-600 cursor-pointer text-sm"
//                       >
//                         Replace
//                       </label>
//                       <button
//                         type="button"
//                         className="text-red-600 text-sm"
//                         onClick={() => {
//                           setFile(null);
//                           setExistingFileUrl(null);
//                         }}
//                       >
//                         Delete
//                       </button>
//                     </div>
//                     <input
//                       id="file-upload"
//                       type="file"
//                       accept=".pdf,.doc,.docx,.txt"
//                       className="hidden"
//                       onChange={handleFileChange}
//                     />
//                   </div>
//                 ) : (
//                   <label
//                     htmlFor="file-upload"
//                     className="border-2 border-dashed border-gray-300 rounded-xl h-36 flex flex-col justify-center items-center gap-y-2 cursor-pointer"
//                   >
//                     <FiUpload className="text-2xl text-gray-400" />
//                     <span className="text-blue-800 font-medium text-sm">
//                       Upload your Resume
//                     </span>
//                     <input
//                       id="file-upload"
//                       type="file"
//                       accept=".pdf,.doc,.docx,.txt"
//                       className="hidden"
//                       onChange={handleFileChange}
//                     />
//                   </label>
//                 )}
//                 {errors.file && (
//                   <p className="text-sm text-red-500">{errors.file}</p>
//                 )}
//                 <button type="submit" className="cta-btn w-full mt-4 py-2">
//                   {isLoading ? (
//                     <div className="loader" />
//                   ) : (
//                     "Submit Application"
//                   )}
//                 </button>
//               </>
//             ) : (
//               <>
//                 <p className="text-sm text-gray-500 mb-1">
//                   Question {step + 1} of {questions.length}
//                 </p>
//                 <div className="relative h-32 overflow-hidden">
//                   <AnimatePresence initial={false} custom={direction}>
//                     <motion.div
//                       key={step}
//                       custom={direction}
//                       initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
//                       animate={{ x: 0, opacity: 1 }}
//                       exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
//                       transition={{ duration: 0.3 }}
//                       className="absolute top-0 left-0 w-full"
//                     >
//                       <label className="flex flex-col gap-y-2">
//                         <p className="font-semibold text-[15px]">
//                           {questions[step]}
//                         </p>
//                         <textarea
//                           value={answers[step]}
//                           onChange={handleAnswerChange}
//                           className="border border-gray-300 rounded-lg px-4 py-2 h-28 text-sm outline-none"
//                         />
//                         {errors.answers && (
//                           <p className="text-sm text-red-500">
//                             {errors.answers}
//                           </p>
//                         )}
//                       </label>
//                     </motion.div>
//                   </AnimatePresence>
//                 </div>
//                 <div className="flex justify-between mt-4">
//                   <button
//                     type="button"
//                     className="border border-gray-400 text-gray-600 rounded px-4 py-1 disabled:opacity-50"
//                     onClick={handlePrevious}
//                     disabled={step === 0}
//                   >
//                     Previous
//                   </button>
//                   <button
//                     type="button"
//                     className="cta-btn px-6 py-1"
//                     onClick={handleNext}
//                   >
//                     Next
//                   </button>
//                 </div>
//               </>
//             )}
//           </form>
//         )}
//       </motion.div>
//     </motion.div>
//   );
// };

// export default ApplyModal;
