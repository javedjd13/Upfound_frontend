import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import ProfileLogo from "../../../assets/company.png";
import { useRef, useState } from "react";
import { FiEdit2, FiPlus } from "react-icons/fi";
import { useForm } from "react-hook-form";

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid 10-digit number")
    .required("Contact number is required"),
  designation: Yup.string().required("Designation is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  gender: Yup.string().required("Gender is required"),
  location: Yup.string().required("Location is required"),
  experience: Yup.string().required("Experience is required"),
  about: Yup.string().required("About is required"),
  tagline: Yup.string().required("Tagline is required"),
});

const defaultValues = {
  name: "",
  phoneNumber: "",
  designation: "",
  email: "",
  gender: "",
  location: "",
  experience: "",
  about: "",
  tagline: "",
};

const ManageProfileForm = () => {
  const [isEditing, setIsEditing] = useState(true);
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema),
  });

 

  const [image, setImage] = useState(null);
  const [imageFile , setImageFIle] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
      setImageFIle(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const onSubmit = (data) => {

    const fullData = {
      ...data,
      profileImage: imageFile,
    };
    setSubmittedData(fullData);
    setIsEditing(false);
  };

  return (
    <div className="w-full mx-auto bg-white shadow rounded-xl space-y-6 container-shadow px-6 py-6">
      <div className="flex justify-between items-center">
        <h2 className="text-[24px] font-semibold tracking-[0.02em]  text-darkgray-300">
          Edit/ Manage Your Profile
        </h2>
        <button className="bg-orange-200 text-white px-4 py-2 text-[12px] font-urbanist rounded-[.4375rem]">
          Community profile
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-lightgray-200 rounded-[20px] p-6">
          {/* Left Side */}
          <div className="flex flex-col justify-between h-full gap-6">
            <div className="flex flex-col items-start">
              <div className="w-26 h-26 bg-white-400 rounded-full flex items-center justify-center overflow-hidden border border-gray-200 shadow">
                <img
                  src={image || ProfileLogo}
                  alt="Company"
                  className="w-[50%] h-[50%] object-cover"
                />
              </div>
              <div className="mt-2 flex gap-3 text-xs text-lightgray-text-2">
                <button
                  type="button"
                  onClick={triggerFileInput}
                  className="flex items-center gap-1 text-[12px] font-medium font-urbanist"
                >
                  Edit <FiEdit2 className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={triggerFileInput}
                  className="flex items-center gap-1 text-[12px] font-medium font-urbanist"
                >
                  Add <FiPlus className="w-3 h-3" />
                </button>
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="flex flex-col gap-4">
              <FieldTextarea
                label="About Yourself"
                name="about"
                register={register}
                errors={errors}
                value={submittedData?.about}
                isEditing={isEditing}
              />
              <FieldTextarea
                label="Tagline"
                name="tagline"
                register={register}
                errors={errors}
                value={submittedData?.tagline}
                isEditing={isEditing}
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="md:col-span-1 grid grid-cols-1 gap-4">
            <Field
              label="Name"
              name="name"
              register={register}
              errors={errors}
              value={submittedData?.name}
              isEditing={isEditing}
            />
            <Field
              label="Contact Number"
              name="phoneNumber"
              register={register}
              errors={errors}
              value={submittedData?.contact}
              isEditing={isEditing}
            />
            <Field
              label="Designation"
              name="designation"
              register={register}
              errors={errors}
              value={submittedData?.designation}
              isEditing={isEditing}
            />
            <Field
              label="E-Mail Address"
              name="email"
              register={register}
              errors={errors}
              value={submittedData?.email}
              isEditing={isEditing}
            />
            <Field
              label="Gender"
              name="gender"
              register={register}
              errors={errors}
              value={submittedData?.gender}
              isEditing={isEditing}
            />
            <Field
              label="Location"
              name="location"
              register={register}
              errors={errors}
              value={submittedData?.location}
              isEditing={isEditing}
            />
            <Field
              label="Work Experience"
              name="experience"
              register={register}
              errors={errors}
              value={submittedData?.experience}
              isEditing={isEditing}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-6">
          {isEditing ? (
            <button
              type="submit"
              className="px-6 py-2 bg-black-600 text-black-500 text-[18px] font-semibold tracking-[0.01em] border border-black-500 rounded-[6px] font-urbanist"
            >
              Save
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                reset(submittedData); // restore form with old data
                setIsEditing(true); // switch to form mode
              }}
              className="px-6 py-2 bg-black-600 text-black-500 text-[18px] font-semibold tracking-[0.01em] border border-black-500 rounded-[6px] font-urbanist"
            >
              Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ManageProfileForm;

const Field = ({ label, name, register, errors, value, isEditing }) => (
  <div className="max-w-md w-full">
    <label className="block text-[14px] font-semibold text-darkgray-300  mb-1">
      {label}
    </label>
    {isEditing ? (
      <>
        <input
          {...register(name)}
          defaultValue={value}
          className={`w-full border rounded-[7px] p-2 ${
            errors[name] ? "border-red-400" : "border-white-400"
          }`}
        />
        {errors[name] && (
          <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
        )}
      </>
    ) : (
      <p className="text-gray-800 border p-2 rounded-md bg-gray-50">
        {value || "-"}
      </p>
    )}
  </div>
);

const FieldTextarea = ({ label, name, register, errors, value, isEditing }) => (
  <div className="max-w-md w-full">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    {isEditing ? (
      <>
        <textarea
          rows={4}
          {...register(name)}
          defaultValue={value}
          className={`w-full border rounded-[.4375rem] p-2 ${
            errors[name] ? "border-red-400" : "border-white-400"
          }`}
        />
        {errors[name] && (
          <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
        )}
      </>
    ) : (
      <p className="text-gray-800 border p-2 rounded-md bg-gray-50 whitespace-pre-line min-h-[100px]">
        {value || "-"}
      </p>
    )}
  </div>
);
