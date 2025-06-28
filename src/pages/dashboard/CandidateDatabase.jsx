import React from "react";
import { useSelector } from "react-redux";
import { useState , useEffect } from "react";
import CandidateData from "../../components/dashboard/candidate-database/CandidateData";
import { managePostJobData } from "../../data/manage-job-data";

const CandidateDatabase = () => {
  const { sidebarOpen } = useSelector((state) => state.handle);

  const [filters, setFilters] = useState({
    remoteOnly: false,
    experience: "",
    salary: "",
    skills: "",
  });

  const salary = [
    {
      title: "Greater than 3 LPA",
      value: 3,
    },
    {
      title: "Greater than 5 LPA",
      value: 5,
    },
    {
      title: "Greater than 7 LPA",
      value: 7,
    },
    {
      title: "Greater than 9 LPA",
      value: 9,
    },
  ];

  // ${sidebarOpen ? "w-[96%] pl-8 " : "w-[88%] pl-2"}

  const skillOptions = [
    { value: "Figma", label: "Figma" },
    { value: "React", label: "React" },
    { value: "JavaScript", label: "JavaScript" },
    { value: "UI Design", label: "UI Design" },
  ];

  const experienceOptions = [
    { value: "1 - 2 years", label: "1 - 2 years" },
    { value: "2 - 4 years", label: "2 - 4 years" },
  ];

  useEffect(() => {
    // Set the selected tab based on the current path

    setFilters({
      remoteOnly: false,
      // easyApply: false,
      experience: "",
      // companyRating: "",
      salary: "",
      skills: "",
    });
  }, [location.pathname]);


  const candidateData = managePostJobData[0].response;
  // console.log(candidateData)

  return (
    <div className="w-full flex flex-col gap-y-6">
      {/* ----- all fiters ----- */}

      <div className="flex justify-between ">
        {/* ---- filters --- */}
        <div
          className={`  flex justify-center flex-wrap gap-x-10 gap-y-6 
           
            `}
        >
          <button
            disabled
            className="border border-lightgray-100 rounded-[7px]  bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
          >
            All filters
          </button>

          <div className="flex gap-x-4">
            {/* ----- Remote only ---- */}

            <button
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  remoteOnly: !prev.remoteOnly,
                }))
              }
              className={`border border-lightgray-100 rounded-[7px]  cursor-pointer py-2 px-4  font-semibold text-[12px] font-sans
                ${
                  filters.remoteOnly
                    ? "bg-orange-100 text-white-100"
                    : "bg-white-100 text-lightgray-text"
                } 
                `}
            >
              Remote Only
            </button>

            {/* ---- easy apply ----- */}
            {/* 
            <button
              onClick={() =>
                setFilters((prev) => ({ ...prev, easyApply: !prev.easyApply }))
              }
              className={`border border-lightgray-100 rounded-[7px]  bg-white-100 py-2 px-6 text-lightgray-text font-semibold text-[12px] font-sans`}
            >
              Easy Apply Only
            </button> */}

            {/* ------ Salary range ------ */}

            <select
              className={`border border-lightgray-100 cursor-pointer rounded-[7px] bg-white-100 text-lightgray-text   py-2 px-4  font-semibold text-[12px]  font-sans
                 
                `}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, salary: e.target.value }))
              }
            >
              <option value="">Salary Range</option>
              {salary.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.title}
                </option>
              ))}
            </select>

            {/* ------ Experience Level ----- */}

            <select
              className={`border border-lightgray-100 cursor-pointer rounded-[7px]  bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px]  font-sans`}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  experience: e.target.value,
                }))
              }
            >
              <option value="">Experience Level</option>
              {experienceOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* Multi-select Experience Dropdown */}
            {/* <div className="w-[180px]  text-[12px]">
              <Select
                isMulti
                options={experienceOptions}
                components={{
                  Option: CustomOption,
                  ValueContainer: CustomValueContainer,
                }}
                closeMenuOnSelect={false}
                hideSelectedOptions={false}
                className={"outline:none"}
                styles={customStyles}
                onChange={(selected) => {
                  const exp = selected.map((opt) => opt.value);
                  console.log("Exp value: ", exp);
                  setFilters((prev) => ({
                    ...prev,
                    experience: selected.map((opt) => opt.value),
                  }));
                }}
                value={experienceOptions.filter((opt) =>
                  filters.experience.includes(opt.value)
                )}
              />
            </div> */}

            {/* ------ Company Rating ------ */}

            {/* <select
            className={`border border-lightgray-100 rounded-[7px] cursor-pointer  bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px]  font-sans`}
            onClick={(e) =>
              setFilters((prev) => ({ ...prev, companyRating: e.target.value }))
            }
          >
            <option value="">Company Rating</option>
            {companyRating.map((item, idx) => (
              <option key={idx} value={item.value}>
                {item.title}
              </option>
            ))}
          </select> */}

            {/* ------ Skills ------ */}

            <select
              className={`border border-lightgray-100 rounded-[7px] cursor-pointer bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px]  font-sans`}

              // onChange={(e) =>
              //   setFilters((prev) => ({ ...prev, salary: e.target.value }))
              // }
            >
              <option value="">Skills</option>
              {skillOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* Multi-select Skills Dropdown */}
            {/* <div
              className={`rounded-[7px]  bg-white-100 text-lightgray-text font-semibold text-[12px]  font-inter`}
            >
              <Select
                isMulti
                options={skillOptions}
                className={"outline:none"}
                placeholder="Select Skills"
                onChange={(selectedOptions) =>
                  setFilters((prev) => ({
                    ...prev,
                    skills: selectedOptions.map((opt) => opt.value),
                  }))
                }
              />
            </div> */}
          </div>
        </div>

        {/* ---- export btn -- */}

        {/* ----- Export As---- */}

        <div>
          <select className="border border-lightgray-100 px-6 py-2 rounded-[7px]  text-[12px] drop ">
            <option>Export As</option>
          </select>
        </div>
      </div>

      {/* ----- all data of candidates ---- */}

     
        <CandidateData data={candidateData}/>
      
    </div>
  );
};

export default CandidateDatabase;
