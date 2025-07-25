import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import ProfileLogo from "../../../assets/company.png";
import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiPlus } from "react-icons/fi";
import { useForm, useFieldArray, set } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";

import { useGetRecruiterProfileQuery } from "../../../redux/apis/profileApi";
import { useUpdateRecruiterProfileMutation } from "../../../redux/apis/profileApi";
import Loader from "../../common/Loader";

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid 10-digit number")
    .required("Contact number is required"),
  designation: Yup.string().required("Designation is required"),
  emailId: Yup.string()
    .email("Invalid emailId")
    .required("emailId is required"),
  gender: Yup.string().required("Gender is required"),
  location: Yup.string().required("Location is required"),
  about: Yup.string().required("About is required"),
  tagline: Yup.string().required("Tagline is required"),
  workExperiences: Yup.array().of(
    Yup.object().shape({
      title: Yup.string().required("Title is required"),
      employmentType: Yup.string().required("Employment type is required"),
      company: Yup.string().required("Company is required"),
      startMonth: Yup.mixed().required("Start month is required"),
      startYear: Yup.mixed().required("Start year is required"),
      endMonth: Yup.mixed().required("End month is required"),
      endYear: Yup.mixed().required("End year is required"),
    })
  ),
  // experiences: Yup.array().of(
  //   Yup.object().shape({
  //     title: Yup.string(),
  //     employmentType: Yup.string(),
  //     company: Yup.string(),
  //     startMonth: Yup.string(),
  //     startYear: Yup.string(),
  //     endMonth: Yup.string(),
  //     endYear: Yup.string(),
  //   })
  // ),
});

const defaultValues = {
  name: "",
  phoneNumber: "",
  designation: "",
  emailId: "",
  gender: "",
  location: "",
  about: "",
  tagline: "",
  workExperiences: [
    {
      title: "",
      employmentType: "",
      company: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
    },
  ],
};

const ManageProfileForm = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isCreate, setIsCreate] = useState(false);
  // const [submittedData, setSubmittedData] = useState(null);
  const dispatch = useDispatch();

  const { data: profileData, isLoading: getUserLoading } =
    useGetRecruiterProfileQuery();
  const [updateProfile, { isLoading: updateProfileLoading }] =
    useUpdateRecruiterProfileMutation();

  const isLoading = getUserLoading || updateProfileLoading;

  const [showEditMsg, setShowEditMsg] = useState({});

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues,
    // resolver: yupResolver(validationSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workExperiences",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append("");
    }
  }, [append, fields.length]);

  const GENDER_OPTIONS = [
    { label: "Female", value: "female" },
    { label: "Male", value: "male" },
    { label: "Other", value: "other" },
  ];

  const EMPLOYMENT_TYPE = [
    { label: "Internships", value: "Internships" },
    { label: "Full-Time", value: "Full-Time" },
    { label: "Freelance", value: "Freelance" },
    { label: "Part-Time", value: "Part-Time" },
    { label: "Co-Founder", value: "Co-Founder" },
  ];

  const MONTH = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const currentYear = new Date().getFullYear();
  const YEAR = Array.from({ length: 20 }, (_, i) => currentYear - i);

  useEffect(() => {
    if (profileData?.data) {
      const raw = profileData.data;

      const transformedWorkExperiences = raw.workExperiences?.map((exp) => ({
        ...exp,
        startMonth:
          typeof exp.startMonth === "number"
            ? MONTH[exp.startMonth - 1]
            : exp.startMonth,
        endMonth:
          typeof exp.endMonth === "number"
            ? MONTH[exp.endMonth - 1]
            : exp.startMonth,
      }));

      const transformedData = {
        ...raw,
        workExperiences: transformedWorkExperiences,
      };


      console.log("Transform data :", transformedData);
      reset(transformedData);
      setImage(raw.profilePicture || ProfileLogo);
      setIsCreate(!raw.tagline);
    }
  }, [profileData]);

  const [image, setImage] = useState(null);
  const [imageFile, setImageFIle] = useState(null);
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

  const handleFocus = (fieldName) => {
    if (!isEditing && !isCreate) {
      setShowEditMsg((prev) => ({
        ...prev,
        [fieldName]: "You can't edit this field right now.",
      }));
    }
  };

  const clearEditMsg = (fieldName) => {
    setShowEditMsg((prev) => ({
      ...prev,
      [fieldName]: "",
    }));
  };
  const onSubmit = async (data) => {
    // Ensure all month/year fields are numbers

    console.log("Wrorkexp : ", data)
    const workExperiences = data.workExperiences.map((exp) => ({
      ...exp,
      startMonth: parseInt(exp.startMonth),
      startYear: parseInt(exp.startYear),
      endMonth: exp.endMonth !== "" ? parseInt(exp.endMonth) : "",
      endYear: exp.endYear !== "" ? parseInt(exp.endYear) : "",
    }));

    const payload = {
      ...data,
      workExperiences,
    };

    try {
      const formData = new FormData();

      for (let key in payload) {
        if (key === "workExperiences" && Array.isArray(payload[key])) {
          formData.append(key, JSON.stringify(payload[key]));
        } else if (payload[key] !== undefined && payload[key] !== null) {
          formData.append(key, payload[key]);
        }
      }

      if (imageFile) {
        formData.append("updatedProfileImage", imageFile);
      }

      if(formData){
        console.log("formdata : ", formData);
      }

      console.log("payload:", payload)

      const response = await updateProfile(formData).unwrap();
      toast.success("Profile updated successfully!");

    } catch (err) {
      console.error("Error submitting:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsEditing(false); // ✅ only once, always runs
    }

  
  };

  const handleEdit = () => {
    setIsEditing(true);
    toast.success("Now, you can edit your info")
    // setIsCreate(false);
    console.log("Edit button clicked");
    // setShowEditMsg({});
  };

  if (isLoading) return <Loader />;

  return (
    <div className="w-full mx-auto bg-white shadow rounded-xl space-y-6 container-shadow px-6 py-6 ">
      <div className="flex justify-between items-center">
        <h2 className="text-[24px] font-semibold tracking-[0.02em]  text-darkgray-300">
          Edit/ Manage Your Profile
        </h2>
        <button className="bg-orange-200 text-white px-4 py-2 text-[12px] font-urbanist rounded-[.4375rem]">
          Community profile
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-lightgray-200 rounded-[20px] p-6 ">
          {/* Left Side */}
          <div className="flex flex-col  h-full gap-y-12 ">
            <div className="flex flex-col items-start ">
              <div className="w-26 h-26 bg-white-400 rounded-full flex items-center justify-center overflow-hidden border border-gray-200 shadow">
                <img
                  src={image}
                  alt="Company"
                  className="w-[100%] h-[100%] object-cover rounded-full"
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
                {/* <button
                  type="button"
                  onClick={triggerFileInput}
                  className="flex items-center gap-1 text-[12px] font-medium font-urbanist">
                  Add <FiPlus className="w-3 h-3" />
                </button> */}
              </div>
              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="flex flex-col gap-4 ">
              <FieldTextarea
                label="About Yourself"
                name="aboutCompany"
                register={register}
                errors={errors}
                // value={submittedData?.about}
                isEditing={isEditing}
                isCreate={isCreate}
                handleFocus={handleFocus}
                handleBlur={clearEditMsg}
                showEditMsg={showEditMsg}
              />
              <FieldTextarea
                label="Tagline"
                name="tagline"
                register={register}
                errors={errors}
                // value={submittedData?.tagline}
                isEditing={isEditing}
                isCreate={isCreate}
                handleFocus={handleFocus}
                handleBlur={clearEditMsg}
                showEditMsg={showEditMsg}
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="md:col-span-1 grid grid-cols-1 gap-4 text-sm">
            <Field
              label="Name"
              name="name"
              register={register}
              errors={errors}
              // value={submittedData?.name}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />
            <Field
              label="Contact Number"
              name="phoneNumber"
              register={register}
              errors={errors}
              // value={submittedData?.contact}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />
            <Field
              label="Designation"
              name="designation"
              register={register}
              errors={errors}
              // value={submittedData?.designation}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />
            <Field
              label="E-Mail Address"
              name="emailId"
              register={register}
              errors={errors}
              // value={submittedData?.emailId}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />
            <FieldDropdown
              label="Gender"
              name="gender"
              options={GENDER_OPTIONS}
              register={register}
              errors={errors}
              // value={submittedData?.gender}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />
            <Field
              label="Location"
              name="location"
              register={register}
              errors={errors}
              // value={submittedData?.location}
              isEditing={isEditing}
              isCreate={isCreate}
              handleFocus={handleFocus}
              handleBlur={clearEditMsg}
              showEditMsg={showEditMsg}
            />

            {/* <label className="w-[32%]">
              <p className="profile-label">Title</p>
              <input
                type="text"
                {...register(`experience.${index}.title`)}
                className=" profile-input font-sans w-full"
              />
            </label> */}

            <div className="flex flex-col gap-y-2">
              <div className="flex justify-between items-center pr-4">
                <p className="font-semibold text-lightgray-text  mb-1">
                  Work Experience
                </p>

                <button
                  type="button"
                  className="text-red-500 hover:underline cursor-pointer font-semibold"
                  onClick={() =>
                    append({
                      title: "",
                      employmentType: "",
                      company: "",
                      startMonth: "",
                      startYear: "",
                      endMonth: "",
                      endYear: "",
                    })
                  }
                >
                  add more
                </button>
              </div>

              {fields.map((item, index) => (
                <div
                  key={item.id}
                  className="border border-lightgray-100 p-4 rounded-lg mb-4"
                >
                  <div className="flex gap-x-4">
                    <Field
                      label="Title"
                      name={`workExperiences.${index}.title`}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      isCreate={isCreate}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />

                    <FieldDropdown
                      label="Employment type"
                      name={`workExperiences.${index}.employmentType`}
                      options={EMPLOYMENT_TYPE}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      isCreate={isCreate}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />

                    <Field
                      label="Company"
                      name={`workExperiences.${index}.company`}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      isCreate={isCreate}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />
                  </div>

                  <div className="flex justify-between gap-x-6">
                    <div className="flex flex-col gap-y-2 w-[45%]">
                      <p className="text-lightgray-text font-semibold">
                        Start Date
                      </p>
                      <div className="flex gap-x-4">
                        <FieldDropdownExp
                          label="Month"
                          name={`workExperiences.${index}.startMonth`}
                          options={MONTH}
                          register={register}
                          isMonth={true}
                          errors={errors}
                          isEditing={isEditing}
                          isCreate={isCreate}
                          handleFocus={handleFocus}
                          handleBlur={clearEditMsg}
                          showEditMsg={showEditMsg}
                        />

                        <FieldDropdownExp
                          label="Year"
                          name={`workExperiences.${index}.startYear`}
                          options={YEAR}
                          register={register}
                          isMonth={false}
                          errors={errors}
                          isEditing={isEditing}
                          isCreate={isCreate}
                          handleFocus={handleFocus}
                          handleBlur={clearEditMsg}
                          showEditMsg={showEditMsg}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-y-2 w-[45%]">
                      <p className="text-lightgray-text font-semibold">
                        End Date
                      </p>
                      <div className="flex gap-x-4">
                        <FieldDropdownExp
                          label="Month"
                          name={`workExperiences.${index}.endMonth`}
                          options={MONTH}
                          register={register}
                          isMonth={true}
                          errors={errors}
                          isEditing={isEditing}
                          isCreate={isCreate}
                          handleFocus={handleFocus}
                          handleBlur={clearEditMsg}
                          showEditMsg={showEditMsg}
                        />

                        <FieldDropdownExp
                          label="Year"
                          name={`workExperiences.${index}.endYear`}
                          options={YEAR}
                          register={register}
                          errors={errors}
                          isMonth={false}
                          isEditing={isEditing}
                          isCreate={isCreate}
                          handleFocus={handleFocus}
                          handleBlur={clearEditMsg}
                          showEditMsg={showEditMsg}
                        />
                      </div>
                    </div>
                  </div>

                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 mt-2"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}

              {/* <div className="flex gap-x-4">
                <Field
                  label="Title"
                  name="experience.title"
                  register={register}
                  errors={errors}
                  // value={submittedData?.location}
                  isEditing={isEditing}
                  handleFocus={handleFocus}
                  handleBlur={clearEditMsg}
                  showEditMsg={showEditMsg}
                />

                <FieldDropdown
                  label="Employment type"
                  name="experience.employmentType"
                  options={GENDER_OPTIONS}
                  register={register}
                  errors={errors}
                  // value={submittedData?.gender}
                  isEditing={isEditing}
                  handleFocus={handleFocus}
                  handleBlur={clearEditMsg}
                  showEditMsg={showEditMsg}
                />

                <Field
                  label="Company"
                  name="experience.company"
                  register={register}
                  errors={errors}
                  // value={submittedData?.location}
                  isEditing={isEditing}
                  handleFocus={handleFocus}
                  handleBlur={clearEditMsg}
                  showEditMsg={showEditMsg}
                />
              </div> */}
              {/* 
              <div className="flex justify-between gap-x-6">
                <div className="flex  flex-col gap-y-2 w-[45%]">
                  <p className="text-lightgray-text font-semibold">
                    Start Date
                  </p>

                  <div className="flex gap-x-4">
                    <FieldDropdownExp
                      label="Month"
                      name="experience.startMonth"
                      options={MONTH}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />

                    <FieldDropdownExp
                      label="Year"
                      name="experience.startYear"
                      options={YEAR}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />
                  </div>
                </div>

                <div className="flex  flex-col gap-y-2 w-[45%]">
                  <p className="text-lightgray-text font-semibold">End Date</p>

                  <div className="flex gap-x-4 ">
                    <FieldDropdownExp
                      label="Month"
                      name="experience.endMonth"
                      options={MONTH}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />

                    <FieldDropdownExp
                      label="Year"
                      name="experience.endYear"
                      options={YEAR}
                      register={register}
                      errors={errors}
                      isEditing={isEditing}
                      handleFocus={handleFocus}
                      handleBlur={clearEditMsg}
                      showEditMsg={showEditMsg}
                    />
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-6">
          {/* {isEditing || isCreate ? ( */}
          <button
            type="submit"
            className="px-6 py-2 bg-black-600 text-black-500 text-[18px] font-semibold tracking-[0.01em] border border-black-500 rounded-[6px] font-urbanist"
          >
            Save
          </button>
          {/* ) : ( */}
          <button
            type="button"
            onClick={handleEdit}
            className="px-6 py-2 bg-black-600 text-red-500 text-[18px] font-semibold tracking-[0.01em] border border-black-500 rounded-[6px] font-urbanist"
          >
            Edit
          </button>
          {/* )} */}
        </div>
      </form>
    </div>
  );
};

export default ManageProfileForm;

const Field = ({
  label,
  name,
  register,
  errors,
  value,
  isEditing,
  isCreate,
  handleFocus,
  handleBlur,
  showEditMsg,
}) => {
  const error = name.split(".").reduce((acc, key) => acc?.[key], errors);
  return (
    <div className=" w-full flex flex-col text-sm">
      <label className="block font-semibold text-lightgray-text-2  mb-1 ">
        {label}
      </label>

      <input
        {...register(name)}
        // defaultValue={value}
        readOnly={!isEditing && !isCreate}
        onFocus={() => handleFocus(name)}
        onBlur={() => handleBlur(name)}
        className={`w-full border rounded-[7px] p-2  ${
          error ? "border-red-400" : "border-white-400"
        }`}
      />

      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}

      {showEditMsg[name] && (
        <p className="text-red-500 text-xs mt-1">{showEditMsg[name]}</p>
      )}
    </div>
  );
};

const FieldTextarea = ({
  label,
  name,
  register,
  errors,
  value,
  isEditing,
  isCreate,
  handleFocus,
  handleBlur,
  showEditMsg,
}) => {
  const error = name.split(".").reduce((acc, key) => acc?.[key], errors);
  return (
    <div className=" w-full  text-sm">
      <label className="block text-sm font-semibold text-lightgray-text-2 mb-1">
        {label}
      </label>

      <textarea
        rows={10}
        readOnly={!isEditing && !isCreate}
        {...register(name)}
        // defaultValue={value}
        onFocus={() => handleFocus(name)}
        onBlur={() => handleBlur(name)}
        className={`w-full border rounded-[.4375rem] p-2 ${
          error ? "border-red-400" : "border-white-400"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}

      {showEditMsg[name] && (
        <p className="text-red-500 text-xs mt-1">{showEditMsg[name]}</p>
      )}
    </div>
  );
};

const FieldDropdown = ({
  label,
  name,
  options,
  register,
  errors,
  isEditing,
  isCreate,
  handleFocus,
  handleBlur,
  showEditMsg,
}) => (
  <div className="w-full text-sm ">
    <label className="block font-semibold text-lightgray-text-2 mb-1">
      {label}
    </label>

    <select
      {...register(name)}
      // defaultValue={value}
      onFocus={() => handleFocus(name)}
      onBlur={() => handleBlur(name)}
      disabled={!isEditing && !isCreate}
      className={`w-full border rounded-[.4375rem] p-2 drop ${
        errors[name] ? "border-red-400" : "border-white-400"
      }`}
    >
      <option value="">Select...</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {errors[name] && (
      <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
    )}

    {showEditMsg[name] && (
      <p className="text-red-500 text-xs mt-1">{showEditMsg[name]}</p>
    )}
  </div>
);

const FieldDropdownExp = ({
  label,
  name,
  options,
  register,
  errors,
  isEditing,
  isCreate,

  isMonth,
  handleFocus,
  handleBlur,
  showEditMsg,
}) => {
  const error = name.split(".").reduce((acc, key) => acc?.[key], errors);
  return (
    <div className="max-w-md w-full text-sm ">
      <label className="block font-semibold text-lightgray-text-2 mb-1">
        {label}
      </label>

      <select
        {...register(name, {
          setValueAs: (v) => (isMonth ? Number(v) || undefined : v),
        })}
        // defaultValue={value}
        onFocus={() => handleFocus(name)}
        onBlur={() => handleBlur(name)}
        disabled={!isEditing && !isCreate}
        className={`w-full border rounded-[.4375rem] p-2 drop ${
          error ? "border-red-400" : "border-white-400"
        }`}
      >
        <option value="">Select...</option>
        {options.map((opt, idx) => (
          <option key={idx} value={isMonth ? idx + 1 : opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}

      {showEditMsg[name] && (
        <p className="text-red-500 text-xs mt-1">{showEditMsg[name]}</p>
      )}
    </div>
  );
};
