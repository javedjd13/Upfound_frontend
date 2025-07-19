// import React from "react";
// import { useState } from "react";
// import { FiUpload } from "react-icons/fi";
// import { useAddJobseekerResumeMutation } from "../../redux/apis/profileApi";
// import { toast } from "react-hot-toast";

// const Resume = () => {
//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState("");

//   const [addJobseekerResume, { isLoading, isError, isSuccess }] =
//     useAddJobseekerResumeMutation();

//   const handleFileChange = async (e) => {
//     const uploadedFile = e.target.files[0];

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

//     // Validation , file size less than 5mb
//     const maxSize = 5 * 1024 * 1024; // 5MB
//     if (uploadedFile.size > maxSize) {
//       setMessage("File size must be less than 5MB.");
//       return;
//     }

//     const formData = new FormData();

//     formData.append("resume", uploadedFile);

//     setFile(uploadedFile);
//     setMessage("");

//     try {
//       await addJobseekerResume(formData).unwrap();
//       toast.sucess("Upload Successful!");
//     } catch (err) {
//       console.error(err);
//       toast.error("Upload failed , Try again...");
//     }

//     //  Replace with your backend endpoint
//     // const formData = new FormData();
//     // formData.append("resume", uploadedFile);

//     // try {
//     //   const res = await fetch("http://localhost:5000/upload-resume", {
//     //     method: "POST",
//     //     body: formData,
//     //   });

//     //   const result = await res.json();
//     //   if (res.ok) {
//     //     setMessage("Upload successful!");
//     //   } else {
//     //     setMessage(result.message || "Upload failed.");
//     //   }
//     // } catch (error) {
//     //   console.error(error);
//     //   setMessage("Upload failed. Try again.");
//     // }
//   };

//   return (
//     <div className="flex flex-col gap-y-6">
//       <div className="flex gap-x-4">
//         <div className="flex flex-col gap-y-2 w-[25%] ">
//           <p className="text-sm font-semibold text-black-300">
//             Upload your latest resume or CV
//           </p>
//           <p className="text-[13px] font-medium text-lightgray-100">
//             File Types: DOC, DOCX, PDF, TXT{" "}
//           </p>
//         </div>

//         {/* ----- upload resume part ------ */}

//         <label
//           htmlFor="file-upload"
//           className="w-[74%] border-2 border-dashed border-lightgray-200 h-[160px] cursor-pointer flex flex-col gap-y-2 justify-center items-center"
//         >
//           {file ? (
//             <div className="flex flex-col justify-center items-center gap-y-2">
//               <p className="text-sm text-gray-700">
//                 <strong>Selected file:</strong> {file.name}
//               </p>
//             </div>
//           ) : (
//             <div className="flex flex-col justify-center items-center gap-y-2">
//               <span className="text-4xl text-lightgray-icon">
//                 <FiUpload />
//               </span>

//               <span className="text-base text-blue-800 font-medium">
//                 Upload new file
//               </span>
//             </div>
//           )}
//           {message && <p className="text-sm text-red-600">{message}</p>}
//           {isLoading && <p className="text-sm text-blue-800">Uploading...</p>}
//           {isSuccess && (
//             <p className="text-sm text-green-600">Upload successful!</p>
//           )}
//           {isError && (
//             <p className="text-sm text-red-600">Upload failed. Try again.</p>
//           )}

//           {/* {message && (
//             <p
//               className={`text-sm ${
//                 message.includes("success") ? "text-green-600" : "text-red-500"
//               }`}
//             >
//               {message}
//             </p>
//           )} */}

//           <input
//             id="file-upload"
//             type="file"
//             accept=".pdf,.doc,.docx,.txt"
//             className="hidden"
//             onChange={handleFileChange}
//           />
//         </label>
//       </div>
//     </div>
//   );
// };

// export default Resume;
import React from "react";
import { useState } from "react";
import { FiUpload } from "react-icons/fi";
import { useAddJobseekerResumeMutation } from "../../redux/apis/profileApi";
import { toast } from "react-hot-toast";

const Resume = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const [addJobseekerResume, { isLoading, isError, isSuccess }] =
    useAddJobseekerResumeMutation();

  const handleFileChange = async (e) => {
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

    // Validation , file size less than 5mb
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (uploadedFile.size > maxSize) {
      setMessage("File size must be less than 5MB.");
      return;
    }

    const formData = new FormData();

    formData.append("resume", uploadedFile);

    setFile(uploadedFile);
    setMessage("");

    try {
      await addJobseekerResume(formData).unwrap();
      toast.success("Upload Successful!");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed , Try again...");
    }

    //  Replace with your backend endpoint
    // const formData = new FormData();
    // formData.append("resume", uploadedFile);

    // try {
    //   const res = await fetch("http://localhost:5000/upload-resume", {
    //     method: "POST",
    //     body: formData,
    //   });

    //   const result = await res.json();
    //   if (res.ok) {
    //     setMessage("Upload successful!");
    //   } else {
    //     setMessage(result.message || "Upload failed.");
    //   }
    // } catch (error) {
    //   console.error(error);
    //   setMessage("Upload failed. Try again.");
    // }
  };

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex gap-x-4">
        <div className="flex flex-col gap-y-2 w-[25%] ">
          <p className="text-sm font-semibold text-black-300">
            Upload your latest resume or CV
          </p>
          <p className="text-[13px] font-medium text-lightgray-100">
            File Types: DOC, DOCX, PDF, TXT{" "}
          </p>
        </div>

        {/* ----- upload resume part ------ */}

        <label
          htmlFor="file-upload"
          className="w-[74%] border-2 border-dashed border-lightgray-200 h-[160px] cursor-pointer flex flex-col gap-y-2 justify-center items-center"
        >
          {file ? (
            <div className="flex flex-col justify-center items-center gap-y-2">
              <p className="text-sm text-gray-700">
                <strong>Selected file:</strong> {file.name}
              </p>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center gap-y-2">
              <span className="text-4xl text-lightgray-icon">
                <FiUpload />
              </span>

              <span className="text-base text-blue-800 font-medium">
                Upload new file
              </span>
            </div>
          )}
          {message && <p className="text-sm text-red-600">{message}</p>}
          {isLoading && <p className="text-sm text-blue-800">Uploading...</p>}
          {isSuccess && (
            <p className="text-sm text-green-600">Upload successful!</p>
          )}
          {isError && (
            <p className="text-sm text-red-600">Upload failed. Try again.</p>
          )}

          {/* {message && (
            <p
              className={`text-sm ${
                message.includes("success") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )} */}

          <input
            id="file-upload"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>
    </div>
  );
};

export default Resume;
