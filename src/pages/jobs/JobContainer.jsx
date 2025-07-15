import React, { use, useEffect } from "react";
import { useState } from "react";
import { startupData } from "../../data/startup-data";
import { useSelector } from "react-redux";
import { useGetAllStartupsQuery } from "../../redux/apis/jobApi";
import { useGetNewJobsQuery } from "../../redux/apis/jobApi";
import { useGetProfileBasedJobsQuery } from "../../redux/apis/jobApi";
import { useGetPopularJobsQuery } from "../../redux/apis/jobApi";
// import Loader from "../../components/common/Loader";
import { filterData } from "../../utils/filteredData";
import { useMemo } from "react";
import { category } from "../../data/jobs-category";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";
import {
  salaryOptions,
  skillOptions,
  workModeOptions,
  roleOptions,
  experienceOptions,
  startupTypeOptions,
  startupStageOptions,
} from "../../data/jobs-data";
// import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { Outlet } from "react-router";
import { useGetCitiesMutation } from "../../redux/apis/locationApi";

// { title: "Popular Jobs", value: "popular", path: "/jobs/popular" },

const cityOptions = [
  { label: "Mumbai", value: "Mumbai" },
  { label: "Bangalore", value: "Bangalore" },
  { label: "Delhi", value: "Delhi" },
  { label: "Pune", value: "Pune" },
  { label: "Ambala", value: "Ambala" },

  ,
];

const JobContainer = () => {
  const navigate = useNavigate();

  const currentTab = location.pathname.split("/").pop();
  const [selectedTab, setSelectedTab] = useState(currentTab || "popular");
  const { sidebarOpen } = useSelector((state) => state.handle);
  // Filters state
  const [filters, setFilters] = useState({
    salary: "",
    experience: "",
    skills: [],
    workMode: "",
    role: "",
    location: [],
    startupType: "",
    startupStage: "",
  });


  //------------- location part ----------

    const [cityResponse, setCityResponse] = useState(cityOptions);

  const [getCities, {  isLoading: cityLoading }] = useGetCitiesMutation();

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await getCities({ country: "India" }).unwrap();
        setCityResponse(response.data); 
        // console.log("response : ", response);
      } catch (err) {
        console.error("Failed to fetch cities:", err);
      }
    };

    fetchCities();
  }, [getCities]);

  //--------------------------------all jobs api-------------------------

  const { data: popularJobs = [], isLoading: popularLoading } =
    useGetPopularJobsQuery(undefined, {
      skip: selectedTab !== "popular",
    });
  const { data: newJobs = [], isLoading: newJobLoading } = useGetNewJobsQuery(
    undefined,
    {
      skip: selectedTab !== "new",
    }
  );
  const { data: basedProfileJobs = [], isLoading: basedProfileLoading } =
    useGetProfileBasedJobsQuery(undefined, {
      skip: selectedTab !== "based_profile",
    });
  const { data: startupJobs = [], isLoading: startupLoading } =
    useGetAllStartupsQuery(undefined, {
      skip: selectedTab !== "startups",
    });

  //common loading
  const isLoading =
    popularLoading ||
    newJobLoading ||
    basedProfileLoading ||
    startupLoading ||
    cityLoading;

  //api data based on tab
  const jobsData =
    selectedTab === "popular"
      ? popularJobs?.data?.data || []
      : selectedTab === "new"
      ? newJobs?.data?.data || []
      : selectedTab === "based_profile"
      ? basedProfileJobs?.data?.data || []
      : startupJobs?.data?.startups || [];

  // if(startupJobs){
  //   console.log("Job ka data : ", popularJobs)

  // }

  //reset filter 
  useEffect(() => {
    setFilters({
      salary: "",
      experience: "",
      skills: [],
      workMode: "",
      role: "",
      location: [],
      startupType: "",
      startupStage: "",
    });

    // Set the selected tab based on the current path
    const currentPath = location.pathname.split("/").pop();
    setSelectedTab(currentPath || "popular");
  }, [selectedTab, location.pathname]);

  const handleChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const filteredJobData = useMemo(() => {
    return filterData(jobsData, filters, selectedTab);
  }, [jobsData, filters, selectedTab]);

  // console.log("filtered data : ", filteredJobData);

  const renderSelect = (label, field, options) => (
    <select
      className="border border-lightgray-100 cursor-pointer rounded-[7px] bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
      value={filters[field]}
      onChange={handleChange(field)}
    >
      <option value="">{label}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt.value}>
          {opt.label || opt.title}
        </option>
      ))}
    </select>
  );

  // const { data: cityOptions = [], isLoading, isError } = useGetCitiesQuery();
  // console.log("Formatted city options:", cityOptions);

  // const [filtering, setFiltering] = useState(false);

  // useEffect(() => {
  //   setFiltering(true);
  //   const timeout = setTimeout(() => setFiltering(false), 200);
  //   return () => clearTimeout(timeout);
  // }, [filters]);

  // if (isLoading) return <Loader />;

  return (
    <div
      className={` h-full  bg-offwhite-bg pb-12   flex flex-col gap-y-10
      
      `}
    >
      {/* --------- tabs ------ */}

      <div className=" flex pl-48 gap-x-14 pt-6   border-b border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text ">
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
        className={`flex justify-center flex-wrap gap-x-10 gap-y-6 ${
          sidebarOpen ? "w-[96%] pl-8" : "w-[88%] pl-2"
        }`}
      >
        <div className="flex gap-x-4 flex-wrap">
          {selectedTab !== "startups" ? (
            <>
              {renderSelect("Salary Range", "salary", salaryOptions)}
              {renderSelect(
                "Experience Level",
                "experience",
                experienceOptions
              )}
              {renderSelect("Work mode", "workMode", workModeOptions)}
              {renderSelect("Role", "role", roleOptions)}

              <MultiSelectDropdown
                label="Skills"
                options={skillOptions}
                value={skillOptions.filter((opt) =>
                  filters.skills.includes(opt.value)
                )}
                onChange={(selected) =>
                  setFilters((prev) => ({
                    ...prev,
                    skills: selected.map((opt) => opt.value),
                  }))
                }
                onApply={(selected) =>
                  console.log("Selected Skills:", selected)
                }
              />
              <MultiSelectDropdown
                label="Location"
                options={cityResponse}
                value={cityResponse?.filter((opt) =>
                  filters.location.includes(opt)
                )}
                onChange={(selected) =>
                  setFilters((prev) => ({
                    ...prev,
                    location: selected.map((opt) => opt),
                  }))
                }
                onApply={(selected) =>
                  console.log("Selected Locations:", selected)
                }
              />
            </>
          ) : (
            <>
              {renderSelect("Startup Type", "startupType", startupTypeOptions)}
              {renderSelect(
                "Startup Stage",
                "startupStage",
                startupStageOptions
              )}

              <MultiSelectDropdown
                label="Location"
                options={cityOptions}
                value={cityOptions.filter((opt) =>
                  filters.location.includes(opt.value)
                )}
                onChange={(selected) =>
                  setFilters((prev) => ({
                    ...prev,
                    location: selected.map((opt) => opt.value),
                  }))
                }
                onApply={(selected) =>
                  console.log("Selected Locations:", selected)
                }
              />
            </>
          )}
        </div>
      </div>

      {/* ------- all filtered jobs ------ */}

      <div className="w-full  min-h-[400px] relative">
        {isLoading ? (
          <div className="absolute inset-0 flex justify-center items-center  bg-opacity-50 z-10">
            <span className="loader"></span>
          </div>
        ) : (
          <Outlet context={{ filteredJobData, startupData }} />
        )}
      </div>
    </div>
  );
};

export default JobContainer;
