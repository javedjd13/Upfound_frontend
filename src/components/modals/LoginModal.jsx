import React from "react";
import { useDispatch } from "react-redux";
import { setUserType } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
const LoginModal = ({ setShowLoginModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

 const handleUserType = (userType) => {
  dispatch(setUserType(userType));
  setShowLoginModal(false);

  if (userType === "ADMIN") {
    // 👉 For admin, send to /admin-login (or /admin) instead of signup
    navigate("/admin-signup");
  } else {
    // 👉 Jobseeker / Recruiter go to signup page
    navigate("/signup");
  }
};


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setShowLoginModal(false)}
      className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: -30 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        //   className="flex flex-col gap-y-6 items-center bg-white rounded-[48px] px-6 py-8 text-center w-[464px] max-[426px]:w-[390px] modal-shadow"
        // >
        className="flex flex-col gap-y-6 items-center bg-white rounded-[48px] px-6 py-8 text-center w-full max-w-[464px] modal-shadow">
        <h2 className="text-[34px] font-bold text-center">
          Login/Signup as a Jobseeker or Recruiter
        </h2>

        <div className="flex flex-col gap-y-8  w-[80%]">
          <button
            onClick={() => handleUserType("JOBSEEKER")}
            className="cta-btn py-3 px-8 flex justify-center items-center text-xl font-semibold">
            Jobseeker
          </button>

          <button
            onClick={() => handleUserType("RECRUITER")}
            className="cta-btn py-3 px-8 flex justify-center items-center text-xl font-semibold">
            Recruiter
          </button>
          <button
            onClick={() => handleUserType("ADMIN")}
            className="cta-btn py-3 px-8 flex justify-center items-center text-xl font-semibold">
            Admin
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoginModal;
