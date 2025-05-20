import React, { useEffect } from "react";
import { useLocation } from "react-router";
import { useNavigate } from "react-router";
import { useState } from "react";
import profile from "../../assets/profile.png";
import pen from "../../assets/icons/pen.svg";

const CreateProfile2Form = () => {
  const location = useLocation();
  const previousData = location.state;
  // console.log(previousData)
  const navigate = useNavigate();

  useEffect(() => {
    if (!previousData) {
      return navigate("/create-profile1");
    }
  }, []);

  const [formData, setFormData] = useState({
    profileImage: null,
    bio: "",
    interest: "",
    status: "",
  });

  const [preview, setPreview] = useState(profile);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, profileImage: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

//   const validate = () => {
//     const errs = {};
//     if (!formData.profileImage) errs.profileImage = "Profile image is required";
//     if (!formData.bio) errs.bio = "Bio is required";
//     if (!formData.interest) errs.interest = "Primary Interest is required";
//     if (!formData.status) errs.status = "Status is required";

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!validate()) return;

    const data = new FormData();
    data.append("name", previousData?.name);
    data.append("phoneNumber", previousData?.phoneNumber);
    data.append("email", previousData?.email);
    data.append("location", previousData?.location);
    data.append("bio", formData.bio);
    data.append("interest", formData.interest);
    data.append("status", formData.status);
    data.append("profileImage", formData.profileImage);

    console.log("Form Submitted");

    navigate("/community");

    //Here code for sending data to backend
  };

  return (
    <div className="w-full flex flex-col items-center  gap-y-8">
      <form className="flex flex-col gap-y-2  w-full">
        {/* Profile Image Upload */}
        <div className="flex flex-col items-center ">
          <label className="cursor-pointer relative  flex flex-col items-center gap-y-2">
            <img
              src={preview}
              alt="Profile Preview"
              className="w-24 h-24 rounded-full object-contain border border-white-200"
            />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            <span className="text-[12px] flex items-center gap-x-1 text-black-200 font-semibold  text-center">
              <img src={pen} alt="pen" />
              Add Profile Picture
            </span>
          </label>
          {errors.profileImage && (
            <p className="text-red-500 text-sm">{errors.profileImage}</p>
          )}
        </div>

        {/* Bio */}
        <label htmlFor="bio">
          <p className="label-text">Bio</p>
          <textarea
            name="bio"
            id="bio"
            value={formData.bio}
            onChange={handleChange}
            className="w-full border border-white-400 rounded py-2 px-3 h-24 resize-none"
          />
          {errors.bio && <p className="text-red-500 text-sm">{errors.bio}</p>}
        </label>

        {/* ------- Interest ----- */}
        <label htmlFor="primary-interest">
          <p className="label-text">Primary Interest</p>
          <input
            type="text"
            name="interest"
            id="primary-interest"
            value={formData.interest}
            onChange={handleChange}
            className="w-full border border-white-400 rounded py-2 px-3"
            required
          />

          {errors.interest && <p className="text-red-500">{errors.interest}</p>}
        </label>

        {/* ------- status ----- */}
        <label htmlFor="status">
          <p className="label-text">Status</p>
          <input
            type="text"
            name="status"
            id="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-white-400 rounded py-2 px-3"
            required
          />

          {errors.status && <p className="text-red-500">{errors.status}</p>}
        </label>
      </form>

      {/* --------- btns ----------- */}

      <div
        className={`flex items-center w-full justify-between mt-8
                    `}
      >
        <button
          onClick={() => navigate("/community")}
          className={`  flex items-center justify-center hover:scale-105 transition-all duration-300 px-12 py-2 w-max skip-btn
                      
                        `}
        >
          Skip
        </button>

        <button
          onClick={handleSubmit}
          className={`orange-btn  flex items-center justify-center hover:scale-105 transition-all duration-300 px-12 py-2 w-max
                         
                          `}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CreateProfile2Form;
