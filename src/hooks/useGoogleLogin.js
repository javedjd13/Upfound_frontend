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

      console.log("user in google login: " , user);

      // call backend API
      const response = await loginWithGoogleApi({
        token: user.accessToken,
        role: userType,
      }).unwrap();

      dispatch(setToken(response.data.accessToken));
      dispatch(setUserType(response.data.user));

      toast.success("Logged in successfully!");
      if (onSuccess) onSuccess();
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
