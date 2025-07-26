// import React from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { useDispatch } from "react-redux";
// import { setUserType } from "../../redux/slices/authSlice"; // Adjust the import path
// import { useLocation } from "react-router";

// const AuthCardLayout = ({ children }) => {
//   // ✅ Redux State
//   const userType = useSelector((state) => state.auth.userType);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const location = useLocation();

//   return (
//     <div className="w-full  min-h-screen  flex items-center justify-center relative py-12">
//       {/* --------- main box ----- */}

//       <div className=" w-[464px]  bg-white-100  flex flex-col items-center   ">
//         {children}
//       </div>

//       {/* ------ recruiter or jobseeker text ------ */}
//       {(location.pathname === "/signup" || location.pathname === "/login") && (
//         <div className="absolute bottom-10 left-16 text-sm font-semibold">
//           {userType === "JOBSEEKER" ? (
//             <p>
//               Are you a Recruiter?{" "}
//               <span
//                 onClick={() => {
//                   navigate("/signup");
//                   // localStorage.setItem("userType", JSON.stringify("recruiter"));
//                   dispatch(setUserType("RECRUITER"));

//                 }}
//                 className="text-orange-200 underline cursor-pointer"
//               >
//                 {" "}
//                 Sign up.
//               </span>
//             </p>
//           ) : (
//             <p>
//               Are you a Jobseeker?{" "}
//               <span
//                 onClick={() => {
//                   navigate("/signup");
//                   // localStorage.setItem("userType", JSON.stringify("jobseeker"));
//                   dispatch(setUserType("JOBSEEKER"));
//                 }}
//                 className="text-orange-200 underline cursor-pointer"
//               >
//                 {" "}
//                 Sign up.
//               </span>
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AuthCardLayout;

import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { setUserType } from "../../redux/slices/authSlice"; // Adjust the import path
import { useLocation } from "react-router";

const AuthCardLayout = ({ children }) => {
  // ✅ Redux State
  const userType = useSelector((state) => state.auth.userType);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  return (
    <div className="w-full  min-h-screen  flex items-center justify-center relative py-12">
      {/* --------- main box ----- */}

      <div className="border-[0.5px] border-white-200  w-[29rem] max-sm:w-[22rem] shadow-xl shadow-shadow-shade-100 rounded-[18px] bg-white-100 px-14 max-sm:px-8 py-14 max-sm:py-[8] flex flex-col items-center   ">
        {children}
      </div>

      {/* ------ recruiter or jobseeker text ------ */}
      {(location.pathname === "/signup" || location.pathname === "/login") && (
        <div className="absolute bottom-10 left-16 text-sm font-semibold">
          {userType === "JOBSEEKER" ? (
            <p>
              Are you a Recruiter?{" "}
              <span
                onClick={() => {
                  navigate("/signup");
                  // localStorage.setItem("userType", JSON.stringify("recruiter"));
                  dispatch(setUserType("RECRUITER"));
                }}
                className="text-orange-200 underline cursor-pointer"
              >
                {" "}
                Sign up.
              </span>
            </p>
          ) : (
            <p>
              Are you a Jobseeker?{" "}
              <span
                onClick={() => {
                  navigate("/signup");
                  // localStorage.setItem("userType", JSON.stringify("jobseeker"));
                  dispatch(setUserType("JOBSEEKER"));
                }}
                className="text-orange-200 underline cursor-pointer"
              >
                {" "}
                Sign up.
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AuthCardLayout;
