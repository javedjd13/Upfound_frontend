import React from 'react'
import { useOutletContext } from 'react-router'
import { useParams , Link} from 'react-router';
import { useState } from 'react';
import { MdArrowDropDown } from "react-icons/md";
import facebook from "../../assets/icons/facebook.svg";
import linkedin from "../../assets/icons/linkedin.svg";
import x from "../../assets/icons/x.svg";
import JobCards from '../../components/startup/JobCards';
import JobDescription from './JobDescription';

const StartupJobs = () => {
     const { singleStartupData  , setActiveTab  } = useOutletContext();
     const jobs = singleStartupData.jobs;
     

     const {startupId , jobId} = useParams();


       // Extract all unique cities
       const uniqueCities = [...new Set(jobs.flatMap((job) => job.city))];
       // Extract unique domains
       const uniqueDomains = [...new Set(jobs.map((job) => job.domain))];
     
       // Extract unique employmentType
       const uniqueEmploymentType = [
         ...new Set(jobs.map((job) => job.employmentType)),
       ];
     
       const [selectedDomain, setSelectedDomain] = useState([]);
       const [selectedCities, setSelectedCities] = useState([]);
       const [selectedEmployment, setSelectedEmployment] = useState([]);
     
       const handleDomainChange = (domain) => {
         if (selectedDomain.includes(domain)) {
           // Remove if already selected
           setSelectedDomain(selectedDomain.filter((d) => d !== domain));
         } else {
           // Add if not selected
           setSelectedDomain([...selectedDomain, domain]);
         }
       };
     
       const handleCityChange = (city) => {
         if (selectedCities.includes(city)) {
           // Remove if already selected
           setSelectedCities(selectedCities.filter((c) => c !== city));
         } else {
           // Add if not selected
           setSelectedCities([...selectedCities, city]);
         }
       };
     
       const handleEmploymentChange = (employment) => {
         if (selectedEmployment.includes(employment)) {
           // Remove if already selected
           setSelectedEmployment(selectedEmployment.filter((e) => e !== employment));
         } else {
           // Add if not selected
           setSelectedEmployment([...selectedEmployment, employment]);
         }
       };

       return (
         <div className="">
           {startupId && jobId ? (
             <JobDescription setActiveTab={setActiveTab} startup={singleStartupData} />
           ) : (
             <div className=" flex gap-x-8 justify-between relative">
               {/* ------- filter box ----- */}

               <div className="w-[20%] border border-lightgray-100 rounded-[7px] py-4 px-4 flex flex-col gap-y-5 text-sm font-normal text-lightgray-text h-max">
                 <h2 className="text-base font-medium text-lightgray-text uppercase">
                   Filter
                 </h2>

                 {/* ---- domain based ---- */}
                 <div className="flex flex-col gap-y-4">
                   <p className="flex gap-x-3 items-center">
                     <span className="text-2xl font-medium">
                       <MdArrowDropDown />{" "}
                     </span>
                     <span className="uppercase ">Domain</span>
                   </p>

                   <div className="flex flex-col gap-y-3 pl-2">
                     {uniqueDomains.map((domain) => (
                       <label
                         key={domain}
                         className="flex items-center gap-x-4"
                       >
                         <input
                           type="checkbox"
                           value={domain}
                           checked={selectedDomain.includes(domain)}
                           onChange={() => handleDomainChange(domain)}
                         />
                         <span className="capitalize"> {domain}</span>
                       </label>
                     ))}
                   </div>
                 </div>

                 {/* ---- city based ---- */}
                 <div className="flex flex-col gap-y-4">
                   <p className="flex gap-x-3 items-center">
                     <span className="text-2xl font-medium">
                       <MdArrowDropDown />{" "}
                     </span>
                     <span className="uppercase ">Location</span>
                   </p>

                   <div className="flex flex-col gap-y-3 pl-2">
                     {uniqueCities.map((city) => (
                       <label key={city} className="flex items-center gap-x-4">
                         <input
                           type="checkbox"
                           value={city}
                           checked={selectedCities.includes(city)}
                           onChange={() => handleCityChange(city)}
                         />
                         <span className="capitalize"> {city}</span>
                       </label>
                     ))}
                   </div>
                 </div>

                 {/* ---- employment type based ---- */}
                 <div className="flex flex-col gap-y-4">
                   <p className="flex gap-x-3 items-center">
                     <span className="text-2xl font-medium">
                       <MdArrowDropDown />{" "}
                     </span>
                     <span className="uppercase ">Employment Type</span>
                   </p>

                   <div className="flex flex-col gap-y-3 pl-2">
                     {uniqueEmploymentType.map((type) => (
                       <label key={type} className="flex items-center gap-x-4">
                         <input
                           type="checkbox"
                           value={type}
                           checked={selectedEmployment.includes(type)}
                           onChange={() => handleEmploymentChange(type)}
                         />
                         <span className="capitalize"> {type}</span>
                       </label>
                     ))}
                   </div>
                 </div>
               </div>

               {/* ----- center part ----- */}

               <div className="w-[50%] flex flex-col">
                 {jobs.map((job, idx) => (
                     <JobCards key={idx} jobData={job}/>
                 ))}
               </div>

               {/* ----- about part ----- */}

               <div className="w-[28%]  pl-4">
                 <div className="border rounded-[10px] h-max  border-lightgray-100 py-8 px-6 flex flex-col gap-y-6">
                   {/* ----- about the company ---- */}
                   <div className="flex flex-col gap-y-2">
                     <h2 className="text-base font-semibold text-lightgray-text">
                       About the Company
                     </h2>
                     <p className="text-sm font-normal text-lightgray-text leading-[22px] text-justify">
                       {singleStartupData.aboutCompany}
                     </p>
                   </div>

                   {/* ------ websites --- */}
                   <div className="flex flex-col gap-y-3">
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
                   </div>
                 </div>
               </div>
             </div>
           )}
         </div>
       );
}

export default StartupJobs