import React from 'react'
import companyLogo from '../../assets/upfound-logo.svg'
import { dateFormatter } from '../../utils/dateFormatter';
import { useNavigate } from 'react-router';


// id: 1,
// company: "Sublime Labs LLC",
// category: "popular", // NEW
// role: "UI/UX Designer",
// location: "Remote",
// experience: "2-4yr",
// salary: "1 - 3 LPA",
// qualifications: ["Bachelors degree", "Masters degree", "Portfolio"],
// summary:
//   "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
// isRemote: true,
// easyApply: true,
// companyRating: 4,
// skills: ["Figma", "UI Design"],
// aiFit: 70,
// datePosted: "2025-05-22T00:00:00Z",
// },



const SingleJobCard = ({data}) => {

const navigate = useNavigate();


  return (
    <div className="border border-lightgray-100 rounded-[20px] bg-white-100 py-4 px-4 flex flex-col justify-between gap-y-4 h-[380px]">
      {/* ------ upper part ----- */}

      <div className="flex justify-between w-full ">
        {/* ----- left side ---- */}

        <div className="flex flex-col gap-y-4">
          {/* ---- profile details ---- */}

          <div className="flex gap-x-4  items-center">
            {/* ----- company logo ---- */}

            <div className="w-[60px] h-[60px] ">
              <img
                src={companyLogo}
                alt={data.company}
                className="w-full h-full aspect-square object-cover rounded-[3px]"
              />
            </div>

            {/* ----- company name and job name --- */}

            <div className="flex flex-col  text-black-100">
              <h1 className="text-[26px] font-medium ">{data.company}</h1>
              <h2 className="text-[22px] font-medium">{data.role}</h2>
            </div>
          </div>

          {/* ------ basic details 1 ----- */}

          <div className="flex text-lightgray-text font-normal text-lg">
            <p className="border-r border-b-lightgray-200 pr-4">
              {data.experience}
            </p>
            <p className="pl-2 pr-4 border-r border-b-lightgray-200">
              {data.salary}
            </p>
            <p className="pl-2">{data.location}</p>
          </div>
        </div>

        {/* ----- date posted ----- */}

        <div className="text-sm text-lightgray-100">
          {dateFormatter(data.datePosted)}
        </div>
      </div>

      {/* ----- middle part ----- */}
      <div className="flex flex-col gap-y-2 text-lg text-lightgray-text ">
        <p className="flex gap-x-2">
          <span className='font-bold'>Qualificatiions:</span>
         <span className='font-normal'>{data.qualifications.join(", ")}</span>
        </p>

        <p className='flex flex-col text-lightgray-text'>
          <span className='font-bold'>Job Summary:</span>
          <span>{data.summary.length > 120 ? data.summary.substring(0,120) : data.summary}</span>
        </p>
      </div>


     {/* ------ bottom part ------ */}

     <div className='flex justify-between text-lg  items-center'>
           <p className='text-lightgray-text'>
            <span className='font-bold text-green-400'>{data.aiFit}%</span> AI Fit Score
           </p>

           <span className='font-bold text-orange-100 underline cursor-pointer' onClick={()=> navigate("/")}>
                 View Details
           </span>
     </div>

    </div>
  );
}

export default SingleJobCard