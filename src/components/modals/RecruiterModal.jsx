import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { setNewUser } from "../../redux/slices/authSlice";


const RecruiterModal = ({ isOpen, setShowModal }) => {
  if (!isOpen) return null;

  const dispatch = useDispatch();

  const [stepModal, setStepModal] = useState(false);
  const navigate = useNavigate();




  const handleYes = () => {
    
    setStepModal(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={()=> {
        setShowModal(false)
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
        {!stepModal ? (
          <div>
            <h2 className="text-xl font-bold">Hello there!</h2>
            <p className="text-3xl font-bold ">
              Are you interested in hiring promising new talent?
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
                  setShowModal(false)
                  dispatch(setNewUser(false))
                }}
              >
                No
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-y-4">
            <h2 className="text-[33px] font-bold">
              Find Talent in 3 easy steps!
            </h2>

            <div className="flex justify-center">
              <ul className="flex flex-col gap-y-2 w-full  ">
                <li className="flex items-center gap-x-4">
                  <span className="text-2xl font-normal">1</span>
                  <span className="text-xl font-medium">
                      Set up your company
                  </span>
                </li>

                <li className="flex items-center gap-x-4">
                  <span className="text-2xl font-normal">2</span>
                  <span className="text-xl font-medium">
                      Invite your team
                  </span>
                </li>

                <li className="flex items-center gap-x-4">
                  <span className="text-2xl font-normal">3</span>
                  <span className="text-xl font-medium">
                      Start recruiting
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex justify-center w-full mt-2">
              <button
                onClick={() => {
                  navigate("/your-startup")
                  dispatch(setNewUser(false));
                }}
                className="cta-btn py-2 px-6 w-[50%] text-lg  font-semibold flex justify-center"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default RecruiterModal;
