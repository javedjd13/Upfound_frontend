import { useState } from "react";
import { FiUpload } from "react-icons/fi";
import { GoShare } from "react-icons/go";
import { useAddJobseekerResumeMutation } from "../../redux/apis/profileApi";
import { toast } from "react-hot-toast";

const Resume = ({ profileData, setActiveTab }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // console.log("Profile Data in Resume: ", profileData?.documentUrl);

  const [addJobseekerResume, { isLoading, isError, isSuccess }] =
    useAddJobseekerResumeMutation();

  const [existingResume, setExistingResume] = useState(
    profileData?.documentUrl || ""
  );
  const handleFileChange = async (e) => {
    const uploadedFile = e.target.files[0];

    setExistingResume("");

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

    const maxSize = 5 * 1024 * 1024;
    if (uploadedFile.size > maxSize) {
      setMessage("File size must be less than 5MB.");
      return;
    }

    setFile(uploadedFile);
    setMessage("");

    const formData = new FormData();
    formData.append("resume", uploadedFile); // ✅ Make sure "resume" matches backend field name
    console.log(formData.get("resume"));

    try {
      await addJobseekerResume(formData).unwrap(); // ✅ send FormData, not plain file
      toast.success("Upload Successful!");
      setActiveTab("Preferences");
      // setExistingResume(uploadedFile.name);
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.message || "Upload failed, try again...");
    }
  };

  return (
    <div className="w-auto h-full bg-white border border-[#E7E7F1] rounded-[10px] p-6 overflow-y-auto">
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
        {existingResume ? (
          <div
            className={`flex flex-col items-center border-2 border-dashed border-gray-300 rounded-xl py-6 px-4 text-center w-full
                
              `}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
              alt="PDF Icon"
              className="w-10 h-10"
            />
            <p className="text-sm mt-2">
              {file?.name || "Already uploaded resume"}
            </p>
            <a
              href={existingResume}
              className="text-[#143FCD] text-sm font-medium">
              {/* View Resume */}
            </a>
            <div className="flex gap-8 mt-1">
              <label
                htmlFor="file-upload"
                className="text-[#143FCD] cursor-pointer text-sm font-medium">
                {file ? "Upload New Resume" : "Replace Resume"}
              </label>
              {/* <button
                type="button"
                className="text-red-600 text-sm font-medium"
                onClick={() => {
                  setFile(null);
                  setExistingResume("");
                  // setExistingFileUrl(null);
                }}
              >
                Delete Resume
              </button> */}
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
            className="w-[74%] border-2 border-dashed border-lightgray-200 h-[160px] cursor-pointer flex flex-col gap-y-2 justify-center items-center">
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

                <span className="text-base text-[#143FCD] font-medium">
                  Upload new file
                </span>
              </div>
            )}
            {message && <p className="text-sm text-red-600">{message}</p>}
            {isLoading && <p className="text-sm text-[#143FCD]">Uploading...</p>}
            {isSuccess && (
              <p className="text-sm text-green-600">Upload successful!</p>
            )}
            {isError && (
              <p className="text-sm text-red-600">Upload failed. Try again.</p>
            )}
            <input
              id="file-upload"
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        )}
      </div>
    </div>
  );
};

export default Resume;
