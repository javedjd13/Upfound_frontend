// import React from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { useDispatch } from "react-redux";
// import { setUserType } from "../../redux/slices/authSlice"; // Adjust the import path
// import { useLocation } from "react-router";

// const AuthCardLayout = ({ children }) => {
//   // ✅ Redux State
//   const userType = useSelector((state) => state.auth.userType);
//   const navigate = useNavigate();---
//   const dispatch = useDispatch();
//   const location = useLocation();
//   return (
//     <div className="w-full  min-h-screen  flex items-center justify-center relative py-12">
//       {/* --------- main box ----- */}

//       <div className=" w-[464px]  bg-white-100  flex flex-col items-center   ">
//         {children}
//       </div>-----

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
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router";
import { setUserType } from "../../redux/slices/authSlice";

const AuthCardLayout = ({ children }) => {
  const userType = useSelector((state) => state.auth.userType);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  return (
    <div className="w-full min-h-screen flex items-center justify-center md:py-12 py-6 px-4 relative">
      {/* Main Auth Card */}
      <div className="w-full max-w-[29rem] bg-white-100 rounded-xl  flex flex-col items-center my-4">
        {children}
      </div>

      {/* Recruiter or Jobseeker Toggle Text */}
      {(location.pathname === "/signup" || location.pathname === "/login") && (
        <div className="absolute bottom-6 left-4 sm:left-10 text-sm font-semibold text-center sm:text-left">
          {userType === "JOBSEEKER" ? (
            <p>
              Are you a Recruiter?{" "}
              <span
                onClick={() => {
                  navigate("/signup");
                  dispatch(setUserType("RECRUITER"));
                }}
                className="text-orange-200 underline cursor-pointer">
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
                  dispatch(setUserType("JOBSEEKER"));
                }}
                className="text-orange-200 underline cursor-pointer">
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
