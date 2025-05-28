import React, { useState } from 'react'

const Overview = ({data}) => {

  const [openToWorkRemote, setOpenToWorkRemote] = useState(data.openToWork);


  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex flex-col gap-y-1">
        <span className="text-base font-semibold"> About Me</span>
        <span className="text-justify font-medium text-sm text-lightgray-text">
          {data.aboutMe}
        </span>
      </div>

      <div className="flex flex-col gap-y-1">
        <span className="text-base font-semibold"> Education</span>
        <p className=" font-medium text-sm text-lightgray-text flex flex-col">
          {data.institute}
          <span className="italic text-[12px]">{data.education}</span>
        </p>
      </div>

      <div className="flex flex-col gap-y-1">
        <span className="text-base font-semibold">Desired Role</span>
        <p className="font-medium text-sm text-lightgray-text flex gap-x-1">
          {data.desiredRole.map((role, idx) => (
            <span key={idx}>
              {role} {idx === data.desiredRole.length - 1 ? "" : ","}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-col gap-y-2">
        <span className="text-base font-semibold"> Desired Salary</span>
        <span className=" font-medium text-sm text-lightgray-text">
          ₹8,50,000 - ₹10,00,000
        </span>
      </div>

      <div className="flex flex-col gap-y-2">
        <span className="text-base font-semibold">Desired Location</span>
        <div className="text-justify font-medium text-sm text-lightgray-text flex gap-x-20 ">
          {data.desiredLocation}

          <label className="flex items-center gap-x-2">
            <input
              id="openToWork"
              type="checkbox"
              checked={openToWorkRemote}
              onChange={(e) => setOpenToWorkRemote(e.target.checked)}
              className="accent-green-500  w-4 h-4  border border-gray-300 rounded "
            />
            <label htmlFor="openToWork">Open to work remote?</label>
          </label>
        </div>
      </div>
    </div>
  );
}

export default Overview