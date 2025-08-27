// // src/hooks/useGoogleLogin.js
// import { auth, googleProvider } from "../firebase/firebase";
// import { signInWithPopup } from "firebase/auth";
// import { toast } from "react-hot-toast";
// import { useLoginWithGoogleMutation } from "../redux/apis/authApi";
// import { useDispatch } from "react-redux";
// import { setToken, setUserType } from "../redux/slices/authSlice";
// import { api } from "../../convex/_generated/api";
// import { useMutation } from "convex/react";

// export const useGoogleLogin = () => {
//   const [loginWithGoogleApi] = useLoginWithGoogleMutation();
//   const dispatch = useDispatch();
//   const syncUser = useMutation(api.chats.createUser);

//   const loginWithGoogle = async (userType, onSuccess) => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       console.log("Google login result:", result);
//       const user = result.user;
//       const allowedRoles = ["JOBSEEKER", "RECRUITER", "ADMIN"];
//       const typeToSend = allowedRoles.includes(userType?.toUpperCase())
//         ? userType.toUpperCase()
//         : null;

//       console.log("Typetosend in google: ", typeToSend);
//       // call backend API
//       const response = await loginWithGoogleApi({
//         token: user.accessToken,
//         role: typeToSend,
//       }).unwrap();

//       await syncUser({
//         userId: response.data.syncUser.userId,
//         name: response.data.syncUser.name,
//         email: response.data.syncUser.email,
//         avatar: response.data.syncUser.avatar,
//         isVerified: response.data.syncUser.isVerified,
//       });

//       console.log("Response from loginWithGoogleApi: ", response);

//       dispatch(setToken(response.data.accessToken));
//       dispatch(setUserType(response.data.role));

//       toast.success("Logged in successfully!");
//       if (onSuccess) {
//         onSuccess();
//       }
//       return response.data;
//     } catch (error) {
//       console.error("Google login error:", error);
//       if (error?.code === "auth/popup-closed-by-user") {
//         toast.info("Sign-in canceled.");
//       } else if (error?.data?.message) {
//         toast.error(error.data.message);
//       } else {
//         toast.error("Sign-in failed. Try again.");
//       }
//     }
//   };

//   return { loginWithGoogle };
// };

// src/hooks/useGoogleLogin.js
import { auth, googleProvider } from "../firebase/firebase";
import { signInWithPopup } from "firebase/auth";
import { toast } from "react-hot-toast";
import { useLoginWithGoogleMutation } from "../redux/apis/authApi";
import { useDispatch } from "react-redux";
import { setToken, setUserType } from "../redux/slices/authSlice";

export const useGoogleLogin = () => {
  const [loginWithGoogleApi] = useLoginWithGoogleMutation();
  const dispatch = useDispatch();

  const loginWithGoogle = async (userType, onSuccess) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // console.log("user in google login: " , user);

      const allowedRoles = ["JOBSEEKER", "RECRUITER", "ADMIN"];
      const typeToSend = allowedRoles.includes(userType?.toUpperCase())
        ? userType.toUpperCase()
        : null;

      console.log("Typetosend in google: ", typeToSend);
      // call backend API
      const response = await loginWithGoogleApi({
        code: user.accessToken,
        token: user.accessToken,
        role: typeToSend,
      }).unwrap();

      dispatch(setToken(response.data.accessToken));
      dispatch(setUserType(response.data.role));

      toast.success("Logged in successfully!");
      if (onSuccess) {
        onSuccess();
      }
      return response.data;
    } catch (error) {
      console.error("Google login error:", error);
      if (error?.code === "auth/popup-closed-by-user") {
        toast.info("Sign-in canceled.");
      } else if (error?.data?.message) {
        toast.error(error.data.message);
      } else {
        toast.error("Sign-in failed. Try again.");
      }
    }
  };

  return { loginWithGoogle };
};
