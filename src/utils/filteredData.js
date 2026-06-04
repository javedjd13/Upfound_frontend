import { toLPA } from "./toLPA";

export const filterData = (data, filters, selectedTab) => {


  if (selectedTab === "startups") {

  //  console.log("startup ka filter data :", data);
  //   console.log("startup ka filter :", filters.startupType);
    return data.filter((startup) => {
    
      // Filter by Startup Type
      if (
        filters.startupType &&
        filters.startupType.length &&
        !filters.startupType.includes(startup.companyType.toLowerCase())
      )
        return false;

      // Filter by Location
      if (
        filters.location &&
        filters.location.length &&
        !filters.location.includes(startup.location)
      )
        return false;

      // Filter by Startup Stage
      if (
        filters.startupStage &&
        filters.startupStage.length &&
        !filters.startupStage.includes(startup.stage)
      )
        return false;

      return true;
    });
  } else {
    return data.filter((job) => {
      const salaryLPA = toLPA(job.salaryFrom);

       const hasEquity = job.equityFrom > 0;
       const hasStipend = job.salaryFrom > 0;

 

  
      // Filter by Salary 
      if (filters.salary) {
        switch (filters.salary) {
          case "Equity + Stipend":
            if (!hasEquity || !hasStipend) return false;
            break;

          case "Equity Only":
            if (!hasEquity || hasStipend) return false;
            break;

          case "Below ₹3 LPA":
            if (salaryLPA >= 3) return false;
            break;
          case "₹3 – ₹5 LPA":
            if (salaryLPA < 3 || salaryLPA >= 5) return false;
            break;
          case "₹5 – ₹10 LPA":
            if (salaryLPA < 5 || salaryLPA >= 10) return false;
            break;
          case "₹10 – ₹20 LPA":
            if (salaryLPA < 10 || salaryLPA >= 20) return false;
            break;
          case "₹20 LPA+":
            if (salaryLPA < 20) return false;
            break;
          default:
            break;
        }
      }

      // Filter by Experience
      if (
        filters.experience &&
        filters.experience.length &&
        !filters.experience.includes(job.workExperience)
      )
        return false;

      // Filter by Skills (multi-selected )
      if (
        filters.skills &&
        filters.skills.length &&
        !filters.skills.every((skill) => job.skills.includes(skill))
      ){
       
          return false;
      }
      

      // Filter by Work Type
      if (
        filters.workMode &&
        filters.workMode.length &&
        !filters.workMode.includes(job.workMode)
      )
        return false;

      // Filter by Role
      if (
        filters.role &&
        filters.role.length &&
        !filters.role.includes(job.typeOfPosition)
      )
        return false;

      // Filter by Location (multi-selected)
      if (
        filters.location &&
        filters.location.length &&
        !filters.location.includes(job.city)
      )
        return false;

      return true;
    });
  }
};
