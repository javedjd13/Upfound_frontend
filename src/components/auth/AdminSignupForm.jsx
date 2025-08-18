import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setToken, setUserType } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

const AdminSignupForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Both fields are required.");
      return;
    }

    // ✅ Temporary logic – create a fake token
    const fakeToken = "ADMIN_" + Math.random().toString(36).substring(2, 12);

    dispatch(setToken(fakeToken));
    dispatch(setUserType("ADMIN"));

    // Save in localStorage so reload doesn’t lose state
    localStorage.setItem("authToken", fakeToken);
    localStorage.setItem("userType", "ADMIN");

    navigate("/admin/dashboard"); // redirect to admin dashboard
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="bg-white w-[464px] rounded-[18px] border border-[#F6F4F3] shadow-[-4px_4px_30px_2px_rgba(155,155,155,0.5)] flex flex-col items-center justify-center px-6 py-8 relative">
      <div className="flex flex-col items-center justify-center w-full">
        {/* Title */}
        <h2 className="text-[34px] font-bold leading-[30px] tracking-[0.01em] text-[#262626] text-center font-urbanist">
          Admin Portal
        </h2>

        {/* Subtitle */}
        <p className="text-[#F24D06] font-semibold text-[20px] text-center mt-2 mb-6 font-avenir">
          Secure login to access the admin dashboard
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center w-full max-w-[324px]"
        >
          <label htmlFor="admin-email" className="w-full space-y-1 mb-4">
            <p className="text-[18px] font-medium text-[#262626]">Admin Email</p>
            <input
              type="email"
              id="admin-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[60px] border border-[#AFAFAF] rounded-[7px] px-4 text-[15px] font-medium text-[#454545] leading-[100%] tracking-[0.01em] focus:outline-none"
              required
            />
          </label>

          <label htmlFor="admin-password" className="w-full space-y-1 mb-4">
            <p className="text-[18px] font-medium text-[#262626]">Password</p>
            <input
              type="password"
              id="admin-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[60px] border border-[#AFAFAF] rounded-[7px] px-4 text-[15px] font-medium text-[#454545] leading-[100%] tracking-[0.01em] focus:outline-none"
              required
            />
          </label>

          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-[330px] h-[50px] bg-[#E3764B] text-white font-semibold text-[20px] leading-[100%] tracking-[0.01em] rounded-[6px] flex items-center justify-center hover:scale-105 transition-transform duration-200"
          >
            Enter Admin Portal
          </button>

          {/* Terms */}
          <p className="text-center mt-4 text-[18px] font-medium leading-[23px] tracking-[0.02em] text-[#333333]">
            By logging in you agree to our{" "}
            <span
              onClick={() => navigate("/terms-conditions")}
              className="text-[#E3764B] underline cursor-pointer"
            >
              Terms and Conditions
            </span>
          </p>
        </form>
      </div>
    </div>
    </div>
  );
};

export default AdminSignupForm;
