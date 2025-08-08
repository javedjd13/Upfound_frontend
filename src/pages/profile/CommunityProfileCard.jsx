import { useState } from "react";
import { motion } from "framer-motion";
import profileLogo from "../../assets/profilelogoo.jpg";

const CommunityProfileCard = () => {
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [pendingChange, setPendingChange] = useState(null); // 'anonymous' or 'non-anonymous'

  const user = {
    name: "Vyshnav M",
    designation: "HR | Hiring Specialist | Tech",
    image: profileLogo,
  };

  const requestToggle = (value) => {
    if (
      (value === "anonymous" && !isAnonymous) ||
      (value === "non-anonymous" && isAnonymous)
    ) {
      setPendingChange(value);
      setShowModal(true);
    }
  };

  const confirmChange = () => {
    setIsAnonymous(pendingChange === "anonymous");
    setShowModal(false);
    setPendingChange(null);
  };

  const cancelChange = () => {
    setShowModal(false);
    setPendingChange(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border border-gray-200 text-[#333] relative">
      {/* Top Section */}
      <div className="flex justify-between items-start flex-wrap gap-4">
        {/* Left - Profile Info */}
        <div className="flex items-center gap-4">
          <img
            src={user.image}
            alt={user.name}
            className="md:w-[113px] md:h-[113px] h-12.5 w-12.5 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="md:text-2xl text-[14px] font-urbanist text-[#111115] font-semibold">
                {user.name}
              </h2>
            </div>
            <p className="text-[#949494] md:text-sm text-[.4656rem] mt-1">
              {user.designation}
            </p>
          </div>
        </div>

        {/* Right - Toggle Switch */}
        <div className="relative flex items-center justify-between md:w-[220px] md:h-7.5 h-[.9375rem] w-[6.875rem] rounded-full bg-[#F3F3F3] px-1 text-sm font-medium">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-0 h-full max-sm:text-[.375rem] w-1/2 bg-[#F25A29] rounded-full z-0"
            style={{ left: isAnonymous ? "0%" : "50%" }}
          />
          <div
            className={`relative text-[.75rem] z-10 w-1/2 text-center max-sm:text-[.375rem] cursor-pointer ${
              isAnonymous ? "text-white" : "text-[#F25A29]"
            }`}
            onClick={() => requestToggle("anonymous")}
          >
            Anonymous
          </div>
          <div
            className={`relative z-10 w-1/2 text-center text-[.75rem] max-sm:text-[.375rem] cursor-pointer ${
              !isAnonymous ? "text-white" : "text-[#F25A29]"
            }`}
            onClick={() => requestToggle("non-anonymous")}
          >
            Non-Anonymous
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="md:mt-6 mt-3">
        <h3 className="md:text-[1rem] text-[.5625rem]  font-semibold text-[#111115] mb-1">
          About
        </h3>
        <p className="md:text-[1rem] text-[.4375rem] text-[#949494] leading-relaxed">
          A passionate management graduate currently working as Specialist HR
          Ops for a Healthtech startup...
        </p>
      </div>

      {/* Work Experience */}
      <div className="md:mt-4 mt-2">
        <h3 className="md:text-[1rem] text-[.5625rem] font-semibold text-[#111115] mb-1">
          Work Experience
        </h3>
        <ul className="md:text-[1rem] text-[.4375rem] text-[#949494] space-y-1 md:pl-4">
          <li>
            - Health Tech Consulting: Implemented digital health solutions
          </li>
          <li>- Data Analysis: Analyzed datasets for healthcare insights</li>
          <li>- Healthcare Innovation: Developed innovative solutions</li>
        </ul>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center z-50"
          onClick={cancelChange} // close on background click
        >
          <div
            className="relative w-full md:max-w-[52.8125rem] md:max-h-[28rem] mx-4 md:mx-0 p-6 rounded-xl"
            style={{
              backgroundColor: "#FFFFFF",
              border: "0.5px solid #949392",
              boxShadow: "-60px 100px 100px 0px #00000080",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={cancelChange}
              className="absolute top-4 right-4 text-[#000000] md:text-xl text-[1rem] font-bold"
            >
              ×
            </button>

            {/* Modal Title */}
            <h2 className="md:text-3xl font-semibold font-urbanist text-[.75rem] text-black mb-1">
              Are you sure you want change your profile to{" "}
              <span className="capitalize">
                {pendingChange === "anonymous" ? "Anonymous" : "Non-Anonymous"}
              </span>
              ?
            </h2>

            {/* Warning Note */}
            <p className="md:text-sm text-[.375rem] font-urbanist font-medium text-[#F25A29] mb-4">
              You can only use this feature one time
            </p>

            {/* Profile Card Preview */}
            <div className="flex items-center gap-4 border md:max-w-[31.4375rem] md:max-h-[7.5rem] border-gray-200 rounded-md px-4 py-3 mb-3">
              <div className="md:w-19 md:h-19 h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-2xl font-bold">
                {pendingChange === "anonymous" ? (
                  <svg
                    className="w-8 h-8 md:h-19 md-w-19 text-gray-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                ) : (
                  user.name[0]
                )}
              </div>
              <div>
                <p className="md:text-base text-[.5625rem] font-semibold text-[#111115]">
                  {pendingChange === "anonymous" ? "Anonymous User" : user.name}
                </p>
              </div>
            </div>

            {/* Info Subtitle */}
            <p className="md:text-[1rem] text-[.375rem] text-[#949392] mb-5">
              This is how the other users will see your profile
            </p>

            {/* Buttons */}
            <div className="flex justify-end space-x-4 md:mt-4 mt-2">
              <button
                onClick={cancelChange}
                className="md:text-sm text-[.5rem] text-[#F25A29] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmChange}
                className="md:text-sm text-[.5rem] bg-[#F25A29] text-white font-medium px-5 py-2 md:rounded-2xl rounded-[.4375rem]"
              >
                Change
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityProfileCard;
