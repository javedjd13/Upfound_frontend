import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { FiPlus, FiEdit2 } from "react-icons/fi";
import ProfileLogo from '../../assets/company.png'
// import ProfileLogo from "../../assets/company-svgrepo-com 1.png";
import { useNavigate } from "react-router";
import { useRef, useState } from "react";
import StartupPreviewForm from "./StartupPreviewFrom";

const schema = Yup.object().shape({
  companyName: Yup.string().required("Company name is required"),
  location: Yup.string().required("Location is required"),
  companyEmail: Yup.string().email("Invalid email").required("Email is required"),
  companyStage: Yup.string().required("Stage is required"),
  companySize: Yup.string().required("Size is required"),
  companyType: Yup.string().required("Type is required"),
  aboutCompany: Yup.string()
    .max(200, "Max 200 words")
    .required("Description is required"),
  website: Yup.string().url("Invalid URL"),
  social: Yup.string().url("Invalid URL"),
});

const COMPANY_STAGES = ["Seed", "Series A", "Series B"];
const COMPANY_SIZES = ["1-10", "11-50", "51-200"];
const COMPANY_TYPES = ["Startup", "Enterprise", "Agency"];

const StartupForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });


  const [previewForm, setPreviewForm] = useState(null);

 

  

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
  };

  const onSubmit = (data) => {
    console.log("Form submitted successfully:", data);
    const fullData = {
      ...data,
      companyLogo: imageFile,
    };
    
    setPreviewForm(fullData);
  };

  
  return (
    <div className=" py-10 px-4 ">
      {previewForm ? (
        <StartupPreviewForm
          companyData={previewForm}
          setPreviewForm={setPreviewForm}
        />
      ) : (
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
                  onClick={triggerFileInput}
                  className="flex items-center gap-1 text-[12px] font-medium leading-[100%] tracking-[0em] align-middle font-urbanist"
                >
                  Edit <FiEdit2 className="w-3 h-3" />
                </button>

                <button
                  onClick={triggerFileInput}
                  className="flex items-center gap-1 text-lightgray-text-2 text-[12px] font-medium leading-[100%] tracking-[0em] align-middle font-urbanist"
                >
                  Add <FiPlus className="w-3 h-3" />
                </button>
              </div>

              {/* Hidden file input */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="flex-1">
              <h1 className="text-[33px] font-semibold leading-[100%] tracking-[0.02em] text-black-100 mb-1">
                Company Name
              </h1>

              <p className="font-medium text-lightgray-100 text-base leading-[100%] tracking-[0.02em] ">
                Company type
              </p>

              <div className="mt-4 grid grid-cols-12 gap-4">
                <div className="col-span-6 md:col-span-3">
                  <label className="block text-[14px] font-semibold leading-[100%] tracking-[0em] font-urbanist mb-1 text-lightgray-text">
                    Website
                  </label>
                  <input
                    {...register("website")}
                    className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm text-gray-600"
                  />
                  {errors.website && (
                    <p className="text-xs text-red-500">
                      {errors.website.message}
                    </p>
                  )}
                </div>
                <div className="col-span-6 md:col-span-3">
                  <label className="block text-[14px] font-semibold leading-[100%] tracking-[0em] font-urbanist mb-1 text-lightgray-text">
                    Social Link
                  </label>
                  <input
                    {...register("social")}
                    className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm text-gray-600"
                  />
                  {errors.social && (
                    <p className="text-xs text-red-500">
                      {errors.social.message}
                    </p>
                  )}
                </div>
                <div className="col-span-12 md:col-span-2 flex items-start">
                  <button className="text-[12px] font-semibold leading-[100%] tracking-[0em] font-urbanist text-orange-200 hover:underline">
                    + Add more
                  </button>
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
                className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600 "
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
                className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-sm text-[12px] text-gray-600"
              />
              {errors.location && (
                <p className="text-xs text-red-500">
                  {errors.location.message}
                </p>
              )}
            </div>
            <div className="col-span-6 md:col-span-3">
              <label className="text-sm  text-lightgray-text">
                Company Stage
              </label>
              <select
                {...register("companyStage")}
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
              <label className="text-sm  text-lightgray-text">
                Company Size
              </label>
              <select
                {...register("companySize")}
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

            {/* ✅ Updated row for Email + Company Type */}
            <div className="col-span-12">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 md:col-span-6">
                  <label className="text-sm  text-lightgray-text">
                    Verify Your Work Email
                  </label>
                  <input
                    {...register("companyEmail")}
                    className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600 "
                  />
                  {errors.companyEmail && (
                    <p className="text-xs text-red-500">
                      {errors.companyEmail.message}
                    </p>
                  )}
                </div>
                <div className="col-span-12 md:col-span-6 flex flex-col gap-1">
                  <label className="text-sm  text-lightgray-text">
                    Company Type
                  </label>
                  <select
                    {...register("companyType")}
                    className="w-[50%] border border-white-400 rounded-[7px] px-3 py-2 text-[12px] drop text-gray-600 "
                  >
                    <option value="">Select...</option>
                    {COMPANY_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  {errors.companyType && (
                    <p className="text-xs text-red-500">
                      {errors.companyType.message}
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
                {...register("aboutCompany")}
                rows={4}
                className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600"
              />
              {errors.aboutCompany && (
                <p className="text-xs text-red-500">
                  {errors.aboutCompany.message}
                </p>
              )}
            </div>

            <div className="col-span-12">
              <label className="text-sm  text-lightgray-text">
                Tell us about your funding details (optional)
              </label>
              <textarea
                {...register("fundingDetails")}
                rows={3}
                className="w-full border border-white-400 rounded-[7px] px-3 py-2 text-[12px] text-gray-600"
              />
              {errors.funding && (
                <p className="text-xs text-red-500">{errors.funding.message}</p>
              )}
            </div>

            <div className="col-span-12 flex justify-end gap-2">
              <button type="submit" className="px-4 py-2 cta-btn">
                Save
              </button>
              <button type="button" className="px-4 py-2 cta-btn">
                Edit
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default StartupForm;
