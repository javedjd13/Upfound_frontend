import React from 'react'
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { IoIosClose } from "react-icons/io";

const CompleteProfile = ({setCompleteProfile}) => {

    const navigate = useNavigate();


    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setCompleteProfile(false)}
        className="fixed inset-0 z-[1600] flex items-center justify-center  bg-black/60  modal"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: -30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: -30 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-y-6 items-center bg-white rounded-[18px]  px-6 py-16 text-center w-[464px] modal-shadow relative"
        >

            <div className='absolute right-4 top-4 text-4xl '>
                <span onClick={()=> setCompleteProfile(false)} className='cursor-pointer'>
                    <IoIosClose/>
                </span>
            </div>


        <h2 className='text-[34px] font-semibold'>
            Complete your profile
        </h2>

        <button
        onClick={()=> navigate("/profile")}
         className='w-[80%] px-8 py-4 bg-orange-100 text-white-100 text-xl flex justify-center items-center font-semibold rounded-2xl'>
            Setup your profile
        </button>

       
        </motion.div>
      </motion.div>
    );
}

export default CompleteProfile