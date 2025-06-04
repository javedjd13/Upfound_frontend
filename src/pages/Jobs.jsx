import React, { useEffect } from "react";
import { useState } from "react";
import { jobData } from "../data/jobs-data";
import Select, { components } from "react-select";
import SingleJobCard from "../components/jobs/SingleJobCard";
import StartupJobCard from "../components/jobs/StartupJobCard";
import { useSelector , useDispatch } from "react-redux";
import { setCompanyTab } from "../redux/slices/handleSlice";
import { startupData } from "../data/startup-data";
import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { Outlet } from "react-router";



const Jobs = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate()
  // const [selectedTab, setSelectedTab] = useState("popular");
  const { sidebarOpen, companyTab } = useSelector((state) => state.handle);

  const { startupId } = useParams();

  // useEffect(() => {
  //   if (startupId) {
  //     dispatch(setCompanyTab("startup"));
  //   }
  // }, []);


  

  const [filters, setFilters] = useState({
    remoteOnly: false,
    easyApply: false,
    experience: "",
    companyRating: "",
    salary: "",
    skills: "",
  });

  // const filterJobs = jobData.filter((job) => {
  //   if (job.category !== selectedTab) return false;
  //   if (filters.remoteOnly && !job.isRemote) return false;
  //   if (filters.easyApply && !job.easyApply) return false;
  //   if (filters.experience && job.experience !== filters.experience)
  //     return false;
  //   if (
  //     filters.companyRating &&
  //     job.companyRating < parseInt(filters.companyRating)
  //   )
  //     return false;


  const filteredJobs = jobData.filter((job) => {

      if (job.category !== companyTab) return false;
    if (filters.remoteOnly && !job.isRemote) return false;
    // if (filters.easyApply && !job.easyApply) return false;
    if (filters.salary) {
      const jobMinSalary = parseInt(job.salary.split(" - ")[0]);
      if (jobMinSalary <= filters.salary) return false;
    }

    //this is for multi-selected experience level
    // if (
    //   filters.experience.length &&
    //   !filters.experience.includes(job.experience)
    // )
    //   return false;

    if (
      filters.companyRating &&
      job.companyRating < parseInt(filters.companyRating)
    )
      return false;

    //this is for multi selected skills
    if (
      filters.skills.length &&
      !filters.skills.every((skill) => job.skills.includes(skill))
    )
      return false;

    //This is for single selected skills

    //   if(filters.skills &&  !job.skills.includes(filters.skills) ) return false

    //   return true;
    // });

    return true;
  });


  const category = [
    {
      title: "Popular Jobs",
      value: "popular",
      path: "/jobs",
    },
    {
      title: "New Jobs",
      value: "new",
      path: "/jobs/new",
    },
    {
      title: "Jobs Based on Your Profile",
      value: "profileBased",
      path: "/jobs/based_profile",
    },
    {
      title: "Explore Start Ups",
      value: "startup",
      path: "/startups",
    },
  ];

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

  const companyRating = [
    {
      title: "3+",
      value: "3",
    },
    {
      title: "4+",
      value: "4",
    },
    {
      title: "5",
      value: "5",
    },
  ];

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


  const customStyles = {
    option: (provided, state) => ({
      ...provided,
    
      fontSize: "14px",
      backgroundColor: state.isSelected
        ? "white" // Removes the blue background
        : state.isFocused
        ? "#f0f0f0" // Optional: subtle hover effect
        : "white",
      color: "black", // Optional: keep text black
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: "#f0f0f0", // Optional: tag background
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: "#333", // Optional: tag text
    }),
  };

  const CustomOption = (props) => {
    return (
      <components.Option {...props}>
        <input
          type="checkbox"
          checked={props.isSelected}
          onChange={() => {}}
          className=" mr-2 text-[12px] "
        />
        <span className=" text-[12px]">{props.label}</span>
      </components.Option>
    );
  };

  const CustomValueContainer = ({ children, ...props }) => {
    const selected = props.getValue();
    return (
      <components.ValueContainer {...props}>
        {selected.length > 0 ? (
          <p className="text-[12px]  gap-x-2 flex items-center">
            Experience{" "}
            <span className="w-[25px] h-[25px] rounded-full bg-green-100 text-sm">{`${selected.length}`}</span>
          </p>
        ) : (
          <span className="text-[12px]">Select Experience</span>
        )}
      </components.ValueContainer>
    );
  };

  return (
    <div
      className={`w-full h-full  bg-offwhite-bg pb-12
      ${sidebarOpen ? "" : ""}
    `}
    >
      {/* setSelectedTab(item.value) */}
      {/* --------- tabs ------ */}

      <div className=" flex pl-34 gap-x-14 pt-6  border-b border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text">
        {category.map((item, idx) => (
          <button
            key={idx}
            onClick={() =>{ 
              dispatch(setCompanyTab(item.value));
              navigate(item.path)
            } }
            className={` border-b-4
                     ${
                       item.value === companyTab
                         ? "border-orange-100"
                         : "border-white"
                     }
                    `}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* ------ all filters  ------ */}

      <div
        className={`  flex justify-center flex-wrap gap-x-10 gap-y-6  py-10 pr-2
          ${sidebarOpen ? "w-[96%] pl-8 " : "w-[88%] pl-2"}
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
              setFilters((prev) => ({ ...prev, remoteOnly: !prev.remoteOnly }))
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
              setFilters((prev) => ({ ...prev, experience: e.target.value }))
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

          <select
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
          </select>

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

      {/* ------- all filtered jobs ------ */}

      <div
        className={` grid grid-cols-2 gap-x-8 gap-y-6 
          
            ${sidebarOpen ? "w-[96%]  " : "w-[88%] "}
          
          `}
      >
        
     <Outlet/>

      
      </div>
    </div>
  );
};

export default Jobs;
