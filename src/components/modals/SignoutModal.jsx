import React from "react";
import { motion } from "framer-motion";
import { useSignoutUserMutation } from "../../redux/apis/authApi";
import { signout } from "../../redux/slices/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import { signoutProfile } from "../../redux/slices/profileSlice";

const SignoutModal = ({ setShowSignoutModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [signoutUser] = useSignoutUserMutation();

  const handleSignout = async () => {
    try {
      await signoutUser().unwrap();
      dispatch(signout());
      dispatch(signoutProfile());
      navigate("/");
      toast.success("Signout Successfully");
    } catch (err) {
      console.error("Signout error: ", err);
      toast.error("Signout failed. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setShowSignoutModal(false)}
      className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: -30 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-y-6 items-center bg-white rounded-[18px]  px-6 py-8 text-center w-[500px] modal-shadow"
      >
        <h2 className="text-2xl font-semibold text-center flex flex-col">
          Are you sure?
          <span>Do you want to Sign out this Account?</span>
        </h2>

        <div className="flex flex-col gap-y-8  w-[80%]">
          <button
            onClick={handleSignout}
            className="cta-btn py-3 px-8 flex justify-center items-center text-xl font-semibold"
          >
            Yes
          </button>

          <button
            onClick={() => {
              // here we have to write logic for deleting the account
              setShowSignoutModal(false);
            }}
            className="cta-btn py-3 px-8 flex justify-center items-center text-xl font-semibold"
          >
            No
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SignoutModal;
