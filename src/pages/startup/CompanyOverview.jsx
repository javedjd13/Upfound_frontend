import React from 'react'
import { useOutletContext } from 'react-router'
import Founders from '../../components/startup/Founders';
import OpenRoles from '../../components/startup/OpenRoles';
import WebsiteCard from '../../components/startup/WebsiteCard';
import { startupTypeOptions } from '../../data/jobs-data';

const CompanyOverview = () => {

  const { singleStartupData ,  setActiveTab  } = useOutletContext();
//  console.log("single startup data in overview: ", singleStartupData);

  const companyType = startupTypeOptions.find(
    (option) => option.value === singleStartupData?.companyType
  )?.label;

  return (
    <div className="flex gap-x-8 justify-between">
      {/* ------ company details ----- */}

      <div className="w-[60%] flex flex-col gap-y-6 ">
        <p className="text-sm leading-[22px] text-justify font-normal text-lightgray-text">
          {singleStartupData?.companySummary}
        </p>

        {/* <Founders data={singleStartupData} /> */}

        {/* ------- open roles ----- */}

        <div className="flex flex-col gap-y-3 w-full">
          <h2 className="text-base font-medium">Open Roles</h2>

          {/* ---- all listing roles ---- */}
          {singleStartupData?.jobIds?.length > 0 ? (
            <div className="flex flex-col gap-y-2">
              {singleStartupData?.jobIds?.map((item, idx) => (
                <OpenRoles key={idx} data={item} setActiveTab={setActiveTab} />
              ))}
            </div>
          ) : (
            <p className="text-lightgray-text ">No open roles available</p>
          )}
        </div>
      </div>

      {/* ------ basic links ---- */}

      <div className="w-[30%] flex flex-col gap-y-6 ">
        {/* ------- company basic detail card ------- */}
        <div className="border border-lightgray-100 rounded-[10px] py-8 px-4 flex flex-col gap-y-3 text-lightgray-text">
          <div className="flex gap-x-1 items-center">
            <span className="font-semibold ">Company Type:</span>
            <span className="text-[12px] text-lightgray-text-3">
              {companyType}
            </span>
          </div>

          <div className="flex gap-x-1 items-center">
            <span className="font-semibold ">Stage:</span>
            <span className="text-[12px] text-lightgray-text-3">
              {singleStartupData?.companyStage}
            </span>
          </div>

          <div className="flex gap-x-1 items-center">
            <span className="font-semibold ">Size:</span>
            <span className="text-[12px] text-lightgray-text-3">
              {singleStartupData?.companySize}
            </span>
          </div>
          <div className="flex gap-x-1 items-center">
            <span className="font-semibold ">Location:</span>
            <span className="text-[12px] text-lightgray-text-3">
              {singleStartupData?.location}
            </span>
          </div>

          <div className="flex gap-x-1 items-center">
            <span className="font-semibold ">Funding Details:</span>
            <span className="text-[12px] text-lightgray-text-3">
              {singleStartupData?.fundingDetails
                ? singleStartupData?.fundingDetails
                : " -"}
            </span>
          </div>
        </div>

        {singleStartupData?.websiteLink ||
        singleStartupData?.socialLink?.length > 0 ? (
          <WebsiteCard
            data={singleStartupData}
            isBorder={true}
            isPadding={true}
          />
        ) : null}
      </div>
    </div>
  );
}

export default CompanyOverview