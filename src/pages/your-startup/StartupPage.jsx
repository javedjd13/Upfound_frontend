import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { FiPlus, FiEdit2 } from "react-icons/fi";
import ProfileLogo from "../../assets/company.png";
import { useNavigate, Navigate } from "react-router";
import { useRef, useState, useEffect } from "react";
// import StartupPreviewForm from "./StartupPreviewFrom";
import { useSelector, useDispatch } from "react-redux";

import { useGetCompanyQuery } from "../../redux/apis/companyApi";
import { useCreateCompanyMutation } from "../../redux/apis/companyApi";
import { useUpdateCompanyMutation } from "../../redux/apis/companyApi";
import { useGetRecruiterProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../../components/common/Loader";
import { toast } from "react-hot-toast";

const currentYear = new Date().getFullYear();

const schema = Yup.object().shape({
  companyName: Yup.string().required("Company name is required"),
  location: Yup.string().required("Location is required"),
  workEmail: Yup.string().email("Invalid email").required("Email is required"),
  companyStage: Yup.string().required("Stage is required"),
  companySize: Yup.string().required("Size is required"),
  companyType: Yup.string().required("Type is required"),
  companySummary: Yup.string()
    // .max(200, "Max 200 words")
    .required("Description is required"),
  foundedIn: Yup.number()
    .typeError("Year must be a number")
    .integer("Year must be an integer")
    .min(1900, "Year must be a valid 4-digit year")
    .max(currentYear, `Year cannot be in the future`)
    .required("Founded In year is required"),
  // websiteLink: Yup.string().url("Invalid URL").required("Website is required"), // ✅ Required now

  // socialLink: Yup.array()
  //   .of(Yup.string().url("Invalid URL").required("Social link is required")) // ✅ Each required
  //   .min(1, "At least one social link is required"),
});

// Add this after useForm

const COMPANY_STAGES = [
  "Idea Stage",
  "MVP Ready",
  "Product Launched",
  "Revenue Generating",
  "Growth Stage",
  "Funded",
];
const COMPANY_SIZES = ["1-5", "5-10", "11-50", "50-100", "100+"];
const COMPANY_TYPES = [
  { value: "edtech", label: "EdTech" },
  { value: "healthtech", label: "HealthTech" },
  { value: "fintech", label: "FinTech" },
  { value: "agritech", label: "AgriTech" },
  { value: "ecommerce_d2c", label: "E-Commerce / D2C" },
  { value: "saas", label: "SaaS (Software as a Service)" },
  { value: "mobility_transportation", label: "Mobility & Transportation" },
  { value: "foodtech", label: "FoodTech" },
  { value: "proptech", label: "PropTech (Property Technology)" },
  { value: "media_entertainment", label: "Media & Entertainment" },
  { value: "hrtech_future_work", label: "HRTech & Future of Work" },
  { value: "greentech", label: "GreenTech / Sustainability" },
  { value: "legaltech_regtech", label: "LegalTech / RegTech" },
  { value: "travel_hospitality", label: "Travel & Hospitality" },
  { value: "ai_ml_deeptech", label: "AI/ML & DeepTech" },
  { value: "social_impact", label: "Social Impact / Non-Profit Tech" },
  { value: "martech_adtech", label: "MarTech / AdTech" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "others", label: "Others" },
  ,
];

const StartupPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState("");
  const [companyNameLive, setCompanyNameLive] = useState("");
  const [companyTypeLive, setCompanyTypeLive] = useState("");
  // const [imageErr , setImageErr] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      socialLink: [{ value: "" }],
    },
  });

  const { data: profileData, isLoading: getUserLoading } =
    useGetRecruiterProfileQuery();
  const {
    data: companyData,
    isLoading: getCompanyLoading,
    // isError,
  } = useGetCompanyQuery();

  const [createCompany, { isLoading: createLoading }] =
    useCreateCompanyMutation();
  const [updateCompany, { isLoading: updateLoading }] =
    useUpdateCompanyMutation();

  const isLoading =
    getCompanyLoading || createLoading || updateLoading || getUserLoading;

  // Prefill form data on fetch

  useEffect(() => {
    if (companyData?.data) {
      const safeJobIds =
        Array.isArray(companyData?.data?.jobIds) &&
        companyData?.data?.jobIds.length > 0
          ? companyData?.data?.jobIds
          : undefined;
      reset({
        ...companyData?.data,
        socialLink:
          companyData?.data?.socialLink?.length > 0
            ? companyData?.data?.socialLink.map((link) => ({ value: link }))
            : [{ value: "" }],
        ...(safeJobIds ? [{ jobIds: safeJobIds }] : {}),
      });
      setImage(companyData?.data?.companyPic || ProfileLogo);
      setCompanyNameLive(companyData?.data?.companyName);
      setCompanyTypeLive(companyData?.data?.companyType);

      setIsEditing(false); // start in preview mode
    } else if (profileData?.data) {
      reset({
        companyName: profileData?.data?.companyName || "",
      });
      setCompanyNameLive(profileData?.data?.companyName || "");
      setCompanyTypeLive(profileData?.data?.companyType || "");
      setIsEditing(true); // start in create mode
    }
  }, [companyData, profileData, reset]);

  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
      setImageFile(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
    console.log("File input triggered");
  };

  const onSubmit = async (data) => {
    const socialLinks = data.socialLink.map((linkObj) => linkObj.value);
    console.log("isEditing:", isEditing);
    const formData = new FormData();
    formData.append("socialLink", JSON.stringify(socialLinks));

        if (imageFile) {
          formData.append("companyPic", imageFile);
        }else{
          // setImageErr("Please upload a company logo");
          toast.error("Please upload a company logo");
          return;
        }

    // add other fields as needed
    for (let key in data) {
      if (key !== "socialLink") {
        formData.append(key, data[key]);
      }
    }

    // if (imageFile) {
    //   formData.append("companyPic", imageFile);
    // }

    try {
      if (companyData?.data && isEditing) {
        await updateCompany(formData).unwrap();
        setHasSubmitted("updated");
      } else {
        await createCompany(formData).unwrap();
        setHasSubmitted("created");
      }
      setIsEditing(false);
    } catch (err) {
      console.error("Error submitting:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleNext = () => {
    if (hasSubmitted === "updated") {
      toast.success("Company updated successfully!");
    } else if (hasSubmitted === "created") {
      toast.success("Company created successfully!");
    }

    navigate("/dashboard/post-jobs");
    setHasSubmitted("");
  };

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLink",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append({ value: "" });
    }
  }, [append, fields.length]);

  if (isLoading) return <Loader />;

  return (
    <div className=" py-10 px-4 ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-5xl mx-auto bg-white rounded-xl container-shadow p-6 space-y-6 "
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col items-center">
            {/* Circular image container */}
            <div
              className={`w-26 h-26  rounded-full flex items-center justify-center overflow-hidden border border-gray-200 shadow
                        ${image ? "bg-white-100" : "bg-white-400"}
                        `}
            >
              <img
                src={image || ProfileLogo}
                alt="Company"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Edit & Add buttons (both trigger same file input) */}
            <div className="mt-2 flex gap-3 text-xs text-lightgray-text-2">
              <button
                type="button"
                onClick={triggerFileInput}
                className="flex items-center gap-1 text-[12px] font-medium leading-[100%] tracking-[0em] align-middle font-urbanist"
              >
                Edit <FiEdit2 className="w-3 h-3" />
              </button>

              {/* <button
                onClick={triggerFileInput}
                className="flex items-center gap-1 text-lightgray-text-2 text-[12px] font-medium leading-[100%] tracking-[0em] align-middle font-urbanist">
                Add <FiPlus className="w-3 h-3" />
              </button> */}
            </div>

            {/* Hidden file input */}
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp"
              ref={fileInputRef}
              onChange={handleImageUpload}
              className="hidden"
              readOnly={!isEditing}
            />
          </div>

          <div className="flex-1">
            <h1 className="text-[33px] font-semibold leading-[100%] tracking-[0.02em] text-black-100 mb-1">
              {companyNameLive || "Company Name"}
            </h1>
            <p className="font-medium text-lightgray-100 text-base leading-[100%] tracking-[0.02em] capitalize">
              {companyTypeLive || "Company type"}
            </p>

            <div className="mt-4 grid grid-cols-12 gap-4">
              {/* Website Input */}
              <div className="col-span-6 md:col-span-3">
                <label className="block text-[14px] font-semibold font-urbanist mb-1 text-darkgray-300">
                  Website
                </label>
                <input
                  {...register("websiteLink")}
                  className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm"
                  readOnly={!isEditing}
                />
                {errors.websiteLink && (
                  <p className="text-xs text-red-500">
                    {errors.websiteLink.message}
                  </p>
                )}
              </div>

              {/* Social Links and +Add More */}
              <div className="col-span-6 md:col-span-9 flex flex-col gap-y-2 ">
                <div>
                  <label className="block text-[14px] font-semibold font-urbanist mb-1 text-darkgray-300">
                    Social links
                  </label>
                  <div className="flex flex-wrap gap-2 ">
                    {/* {socialLinks.map((_, index) => (
                      <div key={index} className="w-[8rem]">
                        <label className="block text-[14px] font-semibold font-urbanist mb-1 text-darkgray-300">
                          Social Link
                        </label>
                        <input
                          {...register(`socialLink[${index}]`)}
                          className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm"
                        />
                        {errors.socialLink?.[index] && (
                          <p className="text-xs text-red-500">
                            {errors.socialLink[index]?.message}
                          </p>
                        )}
                      </div>
                    ))} */}

                    {fields.map((item, index) => (
                      <div key={item.id} className="w-[8rem] relative ">
                        <input
                          {...register(`socialLink.${index}.value`)}
                          readOnly={!isEditing}
                          className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm"
                        />
                        {isEditing && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="text-[10px] text-red-500 absolute top-1 right-1"
                          >
                            X
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add More Button aligned at top */}
                <div className="flex items-start">
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => append({ value: "" })}
                      className="text-[12px] font-semibold text-orange-200 hover:underline"
                    >
                      + Add more
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info Grid */}
        <div className="p-4 border border-[#E7E7F1] rounded-lg grid grid-cols-12 gap-4 font-semibold">
          <div className="col-span-12 md:col-span-3">
            <label className="text-sm   text-lightgray-text">
              Company Name
            </label>
            <input
              {...register("companyName")}
              readOnly={!isEditing}
              onChange={(e) => {
                setCompanyNameLive(e.target.value);
              }}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600"
            />

            {errors.companyName && (
              <p className="text-xs text-red-500">
                {errors.companyName.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-3">
            <label className="text-sm  text-lightgray-text">Location</label>
            <input
              {...register("location")}
              readOnly={!isEditing}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm text-[12px] text-gray-600"
            />
            {errors.location && (
              <p className="text-xs text-red-500">{errors.location.message}</p>
            )}
          </div>
          <div className="col-span-6 md:col-span-3">
            <label className="text-sm  text-lightgray-text">
              Company Stage
            </label>
            <select
              {...register("companyStage")}
              disabled={!isEditing}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] drop text-gray-600"
            >
              <option value="">Select...</option>
              {COMPANY_STAGES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {errors.companyStage && (
              <p className="text-xs text-red-500">
                {errors.companyStage.message}
              </p>
            )}
          </div>
          <div className="col-span-6 md:col-span-3">
            <label className="text-sm  text-lightgray-text">Company Size</label>
            <select
              {...register("companySize")}
              disabled={!isEditing}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] drop text-gray-600 font-semibold"
            >
              <option value="">Select...</option>
              {COMPANY_SIZES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {errors.companySize && (
              <p className="text-xs text-red-500">
                {errors.companySize.message}
              </p>
            )}
          </div>

          {/* ✅ Updated row for Email + Company Type + Founded in */}
          <div className="col-span-12 ">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 md:col-span-5 ">
                <label className="text-sm  text-lightgray-text ">
                  Verify Your Work Email
                </label>
                <input
                  {...register("workEmail")}
                  readOnly={!isEditing}
                  className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600 "
                />
                {errors.workEmail && (
                  <p className="text-xs text-red-500">
                    {errors.workEmail.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 md:col-span-4 flex flex-col gap-1 ">
                <label className="text-sm  text-lightgray-text">
                  Company Type
                </label>
                <select
                  {...register("companyType")}
                  disabled={!isEditing}
                  onChange={(e) => {
                    setCompanyTypeLive(e.target.value);
                  }}
                  className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] drop text-gray-600"
                >
                  {" "}
                  <option value="">Select...</option>
                  {COMPANY_TYPES.map((t, idx) => (
                    <option key={idx} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>

                {errors.companyType && (
                  <p className="text-xs text-red-500">
                    {errors.companyType.message}
                  </p>
                )}
              </div>

              <div className="col-span-12 md:col-span-3 flex flex-col gap-1 ">
                <label className="text-sm  text-lightgray-text">
                  Founded in
                </label>

                <input
                  {...register("foundedIn")}
                  readOnly={!isEditing}
                  className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600 "
                />
                {errors.foundedIn && (
                  <p className="text-xs text-red-500">
                    {errors.foundedIn.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-12">
            <label className="text-sm  text-lightgray-text">
              Describe your company in 200 words
            </label>
            <textarea
              {...register("companySummary")}
              readOnly={!isEditing}
              rows={4}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600"
            />
            {errors.companySummary && (
              <p className="text-xs text-red-500">
                {errors.companySummary.message}
              </p>
            )}
          </div>

          <div className="col-span-12">
            <label className="text-sm  text-lightgray-text">
              Tell us about your funding details (optional)
            </label>
            <textarea
              {...register("fundingDetails")}
              readOnly={!isEditing}
              rows={3}
              className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600"
            />
            {errors.fundingDetails && (
              <p className="text-xs text-red-500">
                {errors.fundingDetails.message}
              </p>
            )}
          </div>

          <div className="col-span-12 flex justify-end gap-2">
            {(!companyData?.data || isEditing) && (
              <button type="submit" className="px-4 py-2 cta-btn">
                Preview
              </button>
            )}

            {companyData?.data && !isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 cta-btn"
              >
                Edit
              </button>
            )}

            {companyData?.data && !isEditing && (
              <>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 cta-btn"
                >
                  Save & Next to Hire
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/your-startup/preview")}
                  className="px-4 py-2 cta-btn"
                >
                  Preview Company
                </button>
              </>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default StartupPage;
