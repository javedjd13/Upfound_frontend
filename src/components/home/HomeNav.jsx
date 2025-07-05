import React from "react";
import Upfound from "../../assets/upfound.png";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";


const HomeNav = ({ setShowLoginModal }) => {
  // const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);
  const navigate = useNavigate();
  

  const handleClick = () => {

    //comment out just for checking things
    // if(token){
    //   navigate("/community");
    // }else{
    //   setShowLoginModal(true);
    // }

    setShowLoginModal(true);

  }
   
  




  return (
    <div>
      {/* ------- navbar container ---------- */}

      <nav className="w-11/12  mx-auto py-8 flex justify-between items--center">
        {/* ------- Logo ------ */}

        <div className="w-[230px]">
          <img
            src={Upfound}
            alt="Upround Logo"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ------ auth btns ------ */}

        <div className="flex items-center gap-x-8 ">
          {/* ------- log in btn ----- */}

          <button
            onClick={handleClick}
            className="px-6 py-3  border rounded-[10px] border-lightgray-icon bg-white-100 "
          >
            Looking for your next role?
          </button>

          {/* ------- log in btn ----- */}

          <button
            onClick={handleClick}
            className="px-6 py-3  border rounded-[10px] border-black-100 bg-black-100 text-white-100 "
          >
            Looking to hire talent?
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomeNav;
