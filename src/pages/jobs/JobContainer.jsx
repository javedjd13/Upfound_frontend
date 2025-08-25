import React, { use, useEffect } from "react";
import { useState } from "react";
import { startupData } from "../../data/startup-data";
import { useSelector } from "react-redux";
import { useGetAllStartupsQuery } from "../../redux/apis/jobApi";
import { useGetNewJobsQuery } from "../../redux/apis/jobApi";
import { useGetProfileBasedJobsQuery } from "../../redux/apis/jobApi";
import { useGetPopularJobsQuery } from "../../redux/apis/jobApi";
import Loader from "../../components/common/Loader";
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
import { useGetJobSkillsQuery } from "../../redux/apis/jobApi";
import Pagination from "../../components/common/Pagination";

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

  const [currentPage, setCurrentPage] = useState(1);
  const currentTab = location.pathname.split("/").pop();
  const [selectedTab, setSelectedTab] = useState(currentTab || "popular");
  const { sidebarOpen } = useSelector((state) => state.handle);

  useEffect(() => {
    window.scrollTo({
      top: 10,
    });
  }, [currentPage]);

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
  const [skillResponse, setSkillResponse] = useState([]);

  const [getCities, { isLoading: cityLoading }] = useGetCitiesMutation();
  const { data: skillsData, isLoading: skillsLoading } = useGetJobSkillsQuery();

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

  useEffect(() => {
    if (skillsData?.data?.skills) {
      setSkillResponse(skillsData.data.skills);
    }
  }, [skillsData]);

  //--------------------------------all jobs api-------------------------

  const { data: popularJobs = [], isLoading: popularLoading } =
    useGetPopularJobsQuery(currentPage, {
      skip: selectedTab !== "popular",
    });
  const { data: newJobs = [], isLoading: newJobLoading } = useGetNewJobsQuery(
    currentPage,
    {
      skip: selectedTab !== "new",
    }
  );
  const { data: basedProfileJobs = [], isLoading: basedProfileLoading } =
    useGetProfileBasedJobsQuery(currentPage, {
      skip: selectedTab !== "based_profile",
    });
  const { data: startupJobs = [], isLoading: startupLoading } =
    useGetAllStartupsQuery(currentPage, {
      skip: selectedTab !== "startups",
    });

  //common loading
  const isLoading =
    popularLoading ||
    newJobLoading ||
    basedProfileLoading ||
    startupLoading ||
    cityLoading ||
    skillsLoading;

  // if (!isLoading && popularJobs) {
  //   console.log("JObs ki apis se ata : ", popularJobs?.data);
  // }

  //api data based on tab
  const jobsData =
    selectedTab === "popular"
      ? popularJobs?.data?.data || []
      : selectedTab === "new"
      ? newJobs?.data?.data || []
      : selectedTab === "based_profile"
      ? basedProfileJobs?.data?.data || []
      : startupJobs?.data?.startups || [];

  const pageInfo =
    selectedTab === "popular"
      ? popularJobs?.data?.paginationInfo || null
      : selectedTab === "new"
      ? newJobs?.data?.paginationInfo || null
      : selectedTab === "based_profile"
      ? basedProfileJobs?.data?.paginationInfo || null
      : startupJobs?.data?.paginationInfo || null;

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
  }, [location.pathname]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTab]);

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
      onChange={handleChange(field)}>
      <option value="">{label}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt.value}>
          {opt.label || opt.title}
        </option>
      ))}
    </select>
  );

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
      
      `}>
      {/* --------- tabs ------ */}

      {/* <div className="flex justify-center gap-x-6 sm:gap-x-10 md:gap-x-14 pt-6 border-b border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text mt-10 sm:mt-0">
        {category.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedTab(item.value);
              navigate(item.path);
            }}
            className={` border-b-4 lg:text-lg text-[.625rem]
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
      </div> */}
      <div className="mt-10 sm:mt-0 overflow-x-auto sm:overflow-visible">
        <div className="flex justify-start sm:justify-center gap-x-6 sm:gap-x-10 md:gap-x-14 pt-6 border-b border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text min-w-max whitespace-nowrap px-4 sm:px-0">
          {category.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedTab(item.value);
                navigate(item.path);
              }}
              className={`border-b-4 text-[.625rem] sm:text-sm md:text-base lg:text-lg ${
                item.value === selectedTab
                  ? "border-orange-100"
                  : "border-white"
              }`}>
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* ------ all filters  ------ */}

      {/* ------ all filters  ------ */}
      <div
        className={`w-full px-4 sm:px-6 md:px-8 ${
          sidebarOpen ? "lg:w-[96%]" : "lg:w-[88%]"
        } mx-auto`}>
        <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-6 lg:gap-x-8 justify-center">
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
                options={skillResponse}
                value={skillResponse?.filter((opt) =>
                  filters.skills.includes(opt)
                )}
                onChange={(selected) =>
                  setFilters((prev) => ({
                    ...prev,
                    skills: selected.map((opt) => opt),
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
                options={cityResponse}
                value={cityResponse.filter((opt) =>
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

      <div className="w-full  min-h-[400px] relative ">
        {isLoading ? (
          <div className="absolute inset-0 flex justify-center items-center  bg-opacity-50 z-10">
            <span className="loader"></span>
          </div>
        ) : filteredJobData.length !== 0 ? (
          <div className="flex flex-col gap-y-10 ">
            <Outlet context={{ filteredJobData, startupData }} />

            <div className="flex justify-center ">
              <Pagination
                currentPage={pageInfo?.currentPage || 1}
                totalPages={pageInfo?.totalPages || 1}
                onPageChange={(newPage) => setCurrentPage(newPage)}
              />
            </div>
            {/* {(filteredJobData.length >= 10 ||
              (pageInfo?.currentPage > 1 && filteredJobData.length >= 1)) && (
              <div className="flex justify-center ">
                <Pagination
                  currentPage={pageInfo?.currentPage || 1}
                  totalPages={pageInfo?.totalPages || 1}
                  onPageChange={(newPage) => setCurrentPage(newPage)}
                />
              </div>
            )} */}
          </div>
        ) : (
          // <div className="h-[400px] flex pl-140 items-center text-lg font-semibold">
          //   No Jobs Found
          // </div>
          <div className="h-[400px] flex items-center justify-center text-lg font-semibold text-center w-full">
            No Jobs Found
          </div>
        )}
      </div>
    </div>
  );
};

export default JobContainer;
