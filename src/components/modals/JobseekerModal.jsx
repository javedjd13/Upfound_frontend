import React from "react";

const JobseekerModal = ({ isOpen, onClose, onYes }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center  bg-black/60  modal">
      <div className="flex flex-col gap-y-6 bg-white rounded-[48px]  px-14 py-8 text-center max-w-[600px] w-full modal-shadow">
        <h2 className="text-xl font-bold">Hello there!</h2>
        <p className="text-3xl font-bold ">
          Are you someone looking to start your next career opportunity?
        </p>
        <div className="flex justify-center gap-x-8 w-full font-semibold text-lg px-4 mt-4">
          <button
            className="cta-btn w-[80%]  px-6 py-2  flex items-center justify-center "
            onClick={onYes}
          >
            Yes
          </button>
          <button
            className="cta-btn w-[80%]  px-6 py-2  flex items-center justify-center"
            onClick={onClose}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobseekerModal;
