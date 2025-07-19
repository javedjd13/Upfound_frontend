import React, { useEffect, useState } from "react";
import JobCards from "../../components/your-jobs/jobCards";
import { useGetAppliedJobsQuery } from "../../redux/apis/jobApi";
import Loader from "../../components/common/Loader";

const MyApplication = () => {
  // This component can be used to display the user's job applications
  // Fetch the applications data from an API and display them here

  const applicationsData = [
    // Example data structure
    {
      id: 1,
      role: "Software Engineer",
      company: "Tech Corp",
      location: ["Remote"],
      description:
        "Looking for a skilled frontend developer to join our team. Responsibilities include developing user interfaces, collaborating with designers, and ensuring a seamless user experience. Requirements include proficiency in React, JavaScript, and CSS. Experience with responsive design and performance optimization is a plus.",
      status: "Applied",
      dateApplied: "2023-10-01",
    },
    {
      id: 2,
      role: "Data Scientist",
      company: "Data Solutions",
      location: ["Mumbai", "Pune"],
      description:
        "Seeking a data scientist to analyze large datasets and provide insights. Responsibilities include building predictive models, conducting statistical analysis, and collaborating with cross-functional teams. Requirements include proficiency in Python, SQL, and machine learning frameworks.",
      status: "Pending",
      dateApplied: "2023-09-15",
    },
    {
      id: 3,
      role: "Product Manager",
      company: "Innovate Inc.",
      location: ["Remote", "Bangalore"],
      description:
        "Looking for a product manager to lead product development initiatives. Responsibilities include defining product vision, gathering requirements, and working closely with engineering teams. Requirements include experience in product management and strong communication skills.",
      status: "Rejected",
      dateApplied: "2023-08-20",
    },
    {
      id: 4,
      role: "UX Designer",
      company: "Design Studio",
      location: ["Delhi", "Hyderabad"],
      description:
        "Seeking a UX designer to create user-centered designs. Responsibilities include conducting user research, creating wireframes, and collaborating with developers. Requirements include proficiency in design tools like Figma and Adobe XD.",
      status: "Pending",
      dateApplied: "2023-10-05",
    },
  ];

  // const [applyJob , setApplyJob] = useState([]);

  const {data: applyJobData , isLoading: applyJobLoading} = useGetAppliedJobsQuery();

  // useEffect(()=> {
  //   if(applyJobData?.data){
  //     setApplyJob(applyJobData?.data);
      
  //   }

  // } , [applyJobData])



  const isLoading = applyJobLoading;


  if(isLoading) return (<Loader/>)

  return (
    <div
      className={` w-full flex 
    ${
      applicationsData.length > 0
        ? "h-full"
        : "h-[400px] justify-center items-center rounded-[20px] bg-white-100 card-shadow "
    }
    `}
    >
      {applyJobData?.data?.length > 0 ? (
        <div className="flex flex-col gap-y-4 w-full">
          {applyJobData?.data?.map((application , idx) => (
            <JobCards
              key={idx}
              data={application}
              savedJob={false}
            />
          ))}
        </div>
      ) : (
        <div className="p-4 text-center h-[300px] flex flex-col gap-y-4 items-center justify-center w-full">
          <h2 className="text-xl font-semibold text-center">No Applications Found</h2>
          <p className="text-gray-600">
            You have not applied for any jobs yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyApplication;
