import React from "react";
import { useState } from "react";
import { FiUpload } from "react-icons/fi";

const Resume = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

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

    setFile(uploadedFile);
    setMessage("Uploading...");

    setMessage("Upload successful!");

    // 👉 Replace with your backend endpoint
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

          {message && (
            <p
              className={`text-sm ${
                message.includes("success") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}

          <input
            id="file-upload"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {/* ---- btns --- */}

      <div className="flex justify-end gap-x-4 ">
        <button className="cta-btn py-2 px-4">Save</button>

        <button className="cta-btn py-2 px-4">Edit</button>
      </div>
    </div>
  );
};

export default Resume;
