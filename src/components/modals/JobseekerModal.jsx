import React from "react";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { setNewUser } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router";

const JobseekerModal = ({ isOpen, setShowModal }) => {
  if (!isOpen) return null;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleYes = () => {
    setShowModal(false);
    navigate("/jobs/popular");
    dispatch(setNewUser(false));
    
  };


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => {
        setShowModal(false);
        dispatch(setNewUser(false));
      }}
      className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: -30 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-y-6 bg-white rounded-[48px]  px-14 py-8 text-center max-w-[600px] w-full modal-shadow"
      >
        <h2 className="text-xl font-bold">Hello there!</h2>
        <p className="text-3xl font-bold ">
          Are you someone looking to start your next career opportunity?
        </p>
        <div className="flex justify-center gap-x-8 w-full font-semibold text-lg px-4 mt-4">
          <button
            className="cta-btn w-[80%]  px-6 py-2  flex items-center justify-center "
            onClick={handleYes}
          >
            Yes
          </button>
          <button
            className="cta-btn w-[80%]  px-6 py-2  flex items-center justify-center"
            onClick={() => {
              setShowModal(false);
              dispatch(setNewUser(false));
            }}
          >
            No
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default JobseekerModal;
