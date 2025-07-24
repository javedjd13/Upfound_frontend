import React from 'react'
import { useOutletContext } from 'react-router'
import { useParams , Link} from 'react-router';
import { useState } from 'react';
// import { MdArrowDropDown } from "react-icons/md";
// import facebook from "../../assets/icons/facebook.svg";
// import linkedin from "../../assets/icons/linkedin.svg";
// import x from "../../assets/icons/x.svg";
import JobCards from '../../components/startup/JobCards';
import JobDescription from './JobDescription';
import WebsiteCard from '../../components/startup/WebsiteCard';

const StartupJobs = () => {
     const { singleStartupData  , setActiveTab  } = useOutletContext();
     const jobs = singleStartupData?.companyDetails?.jobIds;

    //  console.log("single startup ka dat: ", singleStartupData)

    const {
      companySummary,
      websiteLink,
      socialLink,

    } = singleStartupData?.companyDetails || {};
     

     const {startupId , jobId} = useParams();

 
 
       return (
         <div className="">
           {startupId && jobId ? (
             <JobDescription
               setActiveTab={setActiveTab}
              //  startup={singleStartupData}
             />
           ) : (
             <div className=" flex gap-x-8 justify-between relative">
               {/* ------- filter box ----- */}

               {/* ----- center part ----- */}

               <div className="w-[60%] flex flex-col  overflow-hidden ">
                 {jobs?.length > 0 ? (
                   jobs.map((job, idx) => <JobCards key={idx} jobData={job} />)
                 ) : (
                   <div className="h-[200px] flex justify-center items-center font-semibold ">
                     <p>No Jobs Available</p>
                   </div>
                 )}
               </div>

               {/* ----- about part ----- */}

               <div className="w-[35%]  pl-4">
                 <div className="border rounded-[10px] h-max  border-lightgray-100 py-8 px-6 flex flex-col gap-y-6">
                   {/* ----- about the company ---- */}
                   <div className="flex flex-col gap-y-2">
                     <h2 className="text-base font-semibold text-lightgray-text">
                       About the Company
                     </h2>
                     <p className="text-sm font-normal text-lightgray-text leading-[22px] text-justify">
                       {companySummary}
                     </p>
                   </div>

                   {/* ------ websites --- */}

                   {
                      websiteLink ||
                      socialLink?.length > 0 ? (
                        <WebsiteCard
                        websiteLink={websiteLink}
                        socialLink={socialLink}
                          data={singleStartupData}
                          isBorder={false}
                          isPadding={false}
                        />
                      ) : null
                   }

                   {/* <div className="flex flex-col gap-y-3">
                     <div className="flex flex-col gap-y-2">
                       <h2 className="text-base font-semibold text-lightgray-text">
                         Websites
                       </h2>
                       {singleStartupData.websites && (
                         <Link to={singleStartupData.websites} className="text-blue-700">
                           {singleStartupData.websites}
                         </Link>
                       )}
                     </div>

                     <div className="flex flex-col gap-y-2">
                       <h2 className="text-base text-lightgray-text font-semibold">
                         Connect with Us!
                       </h2>
                       <div className="flex items-center gap-x-4">
                         <Link to={singleStartupData.linkedin} className="w-[24px] h-[24px]">
                           <img
                             src={linkedin}
                             alt="linkedin"
                             className="w-full h-full object-cover"
                           />
                         </Link>

                         <Link to={singleStartupData.x} className="w-[24px] h-[24px]">
                           <img
                             src={x}
                             alt="x"
                             className="w-full h-full object-cover"
                           />
                         </Link>

                         <Link to={singleStartupData.facebook} className="w-[24px] h-[24px]">
                           <img
                             src={facebook}
                             alt="facebook"
                             className="w-full h-full object-cover"
                           />
                         </Link>
                       </div>
                     </div>
                   </div> */}
                 </div>
               </div>
             </div>
           )}
         </div>
       );
}

export default StartupJobs