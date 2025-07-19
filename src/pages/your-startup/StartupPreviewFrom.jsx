// import { Navigate, useNavigate } from "react-router";
// import companyLogo from "../../assets/company-preview.png";
// import LinkedInIcon from "../../assets/icons/linkedin.svg";
// import FaIcon from "../../assets/icons/facebook.svg";
// import XIcon from "../../assets/icons/x.svg";
// import { useSelector, useDispatch } from "react-redux";
// import { toast } from "react-hot-toast";
// import { setCompanyFormData } from "../../redux/slices/handleSlice";
// import { setCompanyProfile } from "../../redux/slices/profileSlice";
// import { useCreateCompanyMutation } from "../../redux/apis/companyApi";
// import { setIsEditing } from "../../redux/slices/handleSlice";
// import Loader from "../../components/common/Loader";

// const StartupPreviewForm = () => {
//   const companyProfile = useSelector((state) => state.profile.companyProfile);
//   const companyFormData = useSelector((state) => state.companyForm);

//   const companyData = companyFormData?.companyName
//     ? companyFormData
//     : companyProfile;

//   const navigate = useNavigate();
//   const dispatch = useDispatch();


  

//   if (!companyData) {
//     // console.log("rerun bhejo");
//     return <Navigate to="/your-startup" />;
//   }

//   const handleEdit = () => {
//     // dispatch(setCompanyFormData(null));
//     // dispatch(setIsEditing(true));
//     if (companyProfile) {
//       dispatch(setIsEditing(true));
//       // dispatch(setCompanyFormData(companyProfile));
//     }

//     // console.log("Companyformdata in edit: ", companyFormData);
//     navigate("/your-startup");
//   };

//   const [createCompany, { isLoading: createLoading }] = useCreateCompanyMutation();


//   const isLoading = createLoading;

//   const handleNext = async () => {
//     try {
//       // console.log("Company form data : ".companyFormData);

//       const response = await createCompany(companyFormData).unwrap();
//       toast.success("Company profile created successfully!");

//       dispatch(setCompanyFormData(null));
//       dispatch(setCompanyProfile(response.data.company));

//       navigate("/dashboard/team-details");
//     } catch (err) {
//       console.error("Error while Creating Company: ", err);
//       toast.error("Submission failed");
//     }

//     // console.log("Company form data : ",companyFormData);
//   };

//   const renderField = (label, value, isTextarea = false) => (
//     <div>
//       <label className="block text-[14px] leading-[100%] tracking-[0.02em] mb-1 text-lightgray-text">
//         {label}
//       </label>

//       {isTextarea ? (
//         <textarea
//           readOnly
//           className="input-style min-h-[100px] resize-none text-gray-600  "
//           value={value}
//         />
//       ) : (
//         <input className="input-style text-gray-600" readOnly value={value} />
//       )}
//     </div>
//   );

//   const socialLinks = [
//     {
//       src: LinkedInIcon,
//       alt: "LinkedIn",
//       href: "https://linkedin.com",
//     },
//     { src: XIcon, alt: "Twitter", href: "https://x.com" },
//     {
//       src: FaIcon,
//       alt: "Facebook",
//       href: "https://facebook.com",
//     },
//   ];

//   console.log("company data : ", companyData);


//   if(createLoading) return <Loader/>

//   return (
//     <div className="max-w-5xl mx-auto bg-white  rounded-xl p-6 md:p-10 ">
//       {/* Header */}

//       <div className="flex items-start gap-4 mb-8 border-white-700">
//         <div className="border-white-700 w-26 h-26 container-shadow rounded-[15px]">
//           <img
//             src={companyLogo}
//             alt="Logo"
//             className="w-full h-full  object-cover "
//           />
//         </div>
//         <div>
//           <h1 className="font-semibold text-[33px] leading-[100%] tracking-[0.02em] font-sf text-black-100 mb-2">
//             {companyData.companyName}
//           </h1>
//           <p className="font-medium text-base leading-[100%] tracking-[0.02em]  text-lightgray-100 ">
//             B2B Tech Sales
//           </p>

//           <a
//             href={`mailto:${companyData.companyEmail}`}
//             className="text-[14px] leading-6 font-normal underline font-urbanist text-blue-700"
//           >
//             {companyData.companyEmail}
//           </a>

//           <div className="flex gap-4 mt-2">
//             {socialLinks.map((link, idx) => (
//               <a
//                 key={idx}
//                 href={link.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <img
//                   src={link.src}
//                   alt={link.alt}
//                   className="w-[1.875rem] h-[1.875rem] rounded-md object-contain"
//                 />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Data Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 rounded-[.625rem] border border-lightgray-200 p-6 font-semibold">
//         {renderField("Company Name", companyData?.companyName)}
//         {renderField("Location", companyData?.location)}
//         {renderField("Verify Your Work Email", companyData?.workEmail)}
//         {renderField("Company Type", companyData?.companyType)}
//         {renderField("Company Stage", companyData?.companyStage)}
//         {renderField("Company Size", companyData?.companySize)}
//         <div className="md:col-span-2">
//           {renderField(
//             "Describe your company in 200 words",
//             companyData?.companySummary,
//             true
//           )}
//         </div>
//         <div className="md:col-span-2">
//           {renderField(
//             "Tell us about your funding details (optional)",
//             companyData?.fundingDetails,
//             true
//           )}
//         </div>
//       </div>

//       {/* Footer Buttons */}
//       <div className="flex justify-end gap-4">
//         {Boolean(companyFormData && !companyProfile) && (
//           <button
//             onClick={handleNext}
//             type="button"
//             className="cta-btn rounded px-6 py-2 text-sm"
//           >
//             Next
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={handleEdit}
//           className="cta-btn px-6 py-2 text-sm"
//         >
//           Edit
//         </button>
//       </div>
//     </div>
//   );
// };

// export default StartupPreviewForm;
