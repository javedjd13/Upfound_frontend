import React from "react";
import Upfound from "../../assets/upfound.png";
import { useNavigate } from "react-router";

const HomeNav = () => {

  const navigate = useNavigate();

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

        <div className="flex items-center gap-x-4 ">
          {/* ------- log in btn ----- */}

          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2  border rounded-[10px] border-lightgray-icon bg-white-100 "
          >
            Log In
          </button>

          {/* ------- log in btn ----- */}

          <button
            onClick={() => navigate("/signup ")}
            className="px-6 py-2  border rounded-[10px] border-black-100 bg-black-100 text-white-100 "
          >
            Sign Up
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomeNav;
