import React from "react";
import { motion } from "framer-motion";

const LoginModal = ({ setShowLoginModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setShowLoginModal(false)}
      className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: -30 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-y-6 items-center bg-white rounded-[48px]  px-6 py-8 text-center w-[464px] modal-shadow"
      >
        <h2 className="text-[34px] font-bold">Login/Signup as a Jobseeker or Recruiter</h2>

        <div className="flex flex-col gap-y-4 border w-[80%]">
          <button className="cta-btn py-2 px-8">Jobseeker</button>

          <button>Recruiter</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoginModal;
