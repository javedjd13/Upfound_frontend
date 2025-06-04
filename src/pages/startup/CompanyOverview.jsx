import React from 'react'
import { useOutletContext } from 'react-router'
import Founders from '../../components/startup/Founders';
import OpenRoles from '../../components/startup/OpenRoles';
import WebsiteCard from '../../components/startup/WebsiteCard';

const CompanyOverview = () => {

  const { singleStartupData ,  setActiveTab  } = useOutletContext();


  return (
    <div className="flex gap-x-8 justify-between">
      {/* ------ company details ----- */}

      <div className="w-[60%] flex flex-col gap-y-4">
        <p className="text-sm leading-[22px] text-justify font-normal text-lightgray-text">
        {singleStartupData.aboutCompany}
      </p>

        <Founders data={singleStartupData} />

        {/* ------- open roles ----- */}

        <div className="flex flex-col gap-y-3 w-full">
          <h2 className="text-sm font-medium">Open Roles</h2>

          {/* ---- all listing roles ---- */}

          <div className="flex flex-col gap-y-2 w-full">
          {singleStartupData.jobs.map((item, idx) => (
            <OpenRoles
              key={idx}
              companyData={singleStartupData}
              data={item}
              setActiveTab={setActiveTab}
              // setOpenJobsDescription = {setOpenJobsDescription}
            />
          ))}
        </div>
        </div>
      </div>

      {/* ------ basic links ---- */}
      
    <div className="w-[30%] ">
      <WebsiteCard data={singleStartupData} />
    </div>
    </div>
  );
}

export default CompanyOverview