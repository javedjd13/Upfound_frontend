import React, { use, useEffect } from "react";
import { useState } from "react";
import { startupData } from "../../data/startup-data";
import { useSelector } from "react-redux";


// import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { Outlet } from "react-router";

const JobContainer = () => {
 
  const navigate = useNavigate();

  const category = [
    {
      title: "Popular Jobs",
      value: "popular",
      path: "/jobs/popular",
    },
    {
      title: "New Jobs",
      value: "new",
      path: "/jobs/new",
    },
    {
      title: "Jobs Based on Your Profile",
      value: "based_profile",
      path: "/jobs/based_profile",
    },
    {
      title: "Explore Start Ups",
      value: "startups",
      path: "/jobs/startups",
    },
  ];

  const currentTab = location.pathname.split("/").pop();
  const [selectedTab, setSelectedTab] = useState(currentTab || "popular");
  const { sidebarOpen} = useSelector((state) => state.handle);

  //   const { startupId } = useParams();

  const [filters, setFilters] = useState({
    remoteOnly: false,
    // easyApply: false,
    experience: "",
    // companyRating: "",
    salary: "",
    skills: "",
  });

  // function for filter handling
  //   const filteredJobs = jobData.filter((job) => {
  //     if (job.category !== companyTab) return false;
  //     if (filters.remoteOnly && !job.isRemote) return false;
  //     // if (filters.easyApply && !job.easyApply) return false;
  //     if (filters.salary) {
  //       const jobMinSalary = parseInt(job.salary.split(" - ")[0]);
  //       if (jobMinSalary <= filters.salary) return false;
  //     }

  //     //this is for multi-selected experience level
  //     // if (
  //     //   filters.experience.length &&
  //     //   !filters.experience.includes(job.experience)
  //     // )
  //     //   return false;

  //     if (
  //       filters.companyRating &&
  //       job.companyRating < parseInt(filters.companyRating)
  //     )
  //       return false;

  //     //this is for multi selected skills
  //     if (
  //       filters.skills.length &&
  //       !filters.skills.every((skill) => job.skills.includes(skill))
  //     )
  //       return false;

  //     //This is for single selected skills

  //     //   if(filters.skills &&  !job.skills.includes(filters.skills) ) return false

  //     //   return true;
  //     // });

  //     return true;
  //   });

  // Here in place of filtered .. we take the data from backend by calling api and filtering it
  //just calling it  filtered so we send the prop to the child component
  const filteredJobs = [...new Set(startupData.flatMap((item) => item.jobs))];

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

  // const companyRating = [
  //   {
  //     title: "3+",
  //     value: "3",
  //   },
  //   {
  //     title: "4+",
  //     value: "4",
  //   },
  //   {
  //     title: "5",
  //     value: "5",
  //   },
  // ];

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
    const currentPath = location.pathname.split("/").pop();
    setSelectedTab(currentPath || "popular");

    setFilters({
      remoteOnly: false,
      // easyApply: false,
      experience: "",
      // companyRating: "",
      salary: "",
      skills: "",
    });


  }, [location.pathname]);

  return (
    <div
      className={`w-full h-full  bg-offwhite-bg pb-12
        ${sidebarOpen ? "" : ""}
      `}
    >
     
      {/* --------- tabs ------ */}

      <div className=" flex pl-34 gap-x-14 pt-6  border-b border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text">
        {category.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedTab(item.value);
              
              navigate(item.path);
            }}
            className={` border-b-4
                       ${
                         item.value === selectedTab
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

      {/* ------- all filtered jobs ------ */}

      <div className="w-full ">
        <Outlet context={{ filteredJobs , startupData }} />
      </div>
    </div>
  );
};

export default JobContainer;



//we can work like that whenvever we are on integration part 

// const jobData = {
//   popular: [...],       // Array of job objects
//   new: [...],
//   recommended: [...]
// };

// export default function JobsLayout() {
//   const location = useLocation();
//   const [filters, setFilters] = useState({ location: '', experience: '' });

//   const currentTab = location.pathname.split("/").pop();
//   const rawJobs = jobData[currentTab] || [];

//   // Filter logic here
//   const filteredJobs = rawJobs.filter(job => {
//     return (
//       (!filters.location || job.location === filters.location) &&
//       (!filters.experience || job.experience === filters.experience)
//     );
//   });