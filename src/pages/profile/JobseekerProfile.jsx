import React, { useEffect, useState } from "react";
import { FaSquareFull } from "react-icons/fa6";
import profilePhoto from "../../assets/profile.png";
import Overview from "../../components/profile/Overview";
import Profile from "../../components/profile/profileForm/Profile";
import Resume from "../../components/profile/Resume";
import Preferences from "../../components/profile/Preferences";
import Culture from "../../components/profile/Culture";
import { MdEdit } from "react-icons/md";
import {
  useAddJobseekerProjectLinksMutation,
  useGetJobseekerProfileQuery,
  useUploadJobseekerProfilePictureMutation,
} from "../../redux/apis/profileApi";
import { toast } from "react-hot-toast";
import Loader from "../../components/common/Loader";
import { useNavigate } from "react-router";

const JobseekerProfile = () => {
  const navigate = useNavigate();

  const tabs = ["Overview", "Profile", "Resume", "Preferences", "Culture"];

  // Fetching jobseeker Project Links
  const [activeTab, setActiveTab] = useState("Overview");
  const [readonlyFields, setReadonlyFields] = useState([]);
  const [projectLinks, setProjectLinks] = useState([""]);
  const [hasInitializedLinks, setHasInitializedLinks] = useState(false);

  const [addJobseekerProjectLinks, { isLoading: isSubmittingLinks }] =
    useAddJobseekerProjectLinksMutation();

  // Fetching jobseeker profile data using the custom hook
  const { data: response, isLoading, isError } = useGetJobseekerProfileQuery();

  if (isLoading)
    return (
      <p className="text-center">
        <Loader />
      </p>
    );
  if (isError || !response || !response.data)
    return <p className="text-center text-red-500">Failed to load profile</p>;

  // console.log("API Data from JobSeekerProfile Component side", response);

  const apiData = response.data;
  const userEducationDegree =
    apiData.userEducation?.[0]?.education?.[0]?.degree;
  const userData = {
    ...apiData,
    name: apiData.name,
    profileImage: apiData.profilePicture || profilePhoto,
    profileViews: apiData.profileView || 0,
    searchViews: apiData.searchView || 0,
    skills: apiData.skills || [],
    desiredRole: apiData.desiredRole || [],
    preferences: apiData.preferences || [],
    cultures: apiData.cultures || [],
    links: apiData.links,
    bio: apiData.bio,
    institute: apiData.institute,
    desiredSalary: apiData.desiredSalary,
    openToWork: apiData.openToWork || false,
    location: apiData.location,
    education: userEducationDegree,
    experience: apiData.workExperiences || "4 months",
    phoneNumber: apiData.phoneNumber,
    email: apiData.email,
    availability: apiData.availability,
    activelyLooking: apiData.activelyLooking || false,
  };

  const maxLinks = 3;

  const handleAddLink = () => {
    if (projectLinks.length < maxLinks) {
      setProjectLinks([...projectLinks, ""]);
    }
  };

  const handleLinkChange = (index, value) => {
    const updated = [...projectLinks];
    updated[index] = value;
    setProjectLinks(updated);
  };
  const handleSubmitLinks = async () => {
    try {
      const isValidUrl = (str) => {
        try {
          new URL(str);
          return true;
        } catch {
          return false;
        }
      };

      const filteredLinks = projectLinks
        .map((link) => link.trim())
        .filter((link) => link && isValidUrl(link));

      if (filteredLinks.length === 0) {
        toast.error("Please enter at least one valid project link.");
        return;
      }

      await addJobseekerProjectLinks({ links: filteredLinks }).unwrap();
      toast.success("Project links saved successfully!");

      // Mark only saved, valid inputs as readonly
      const readonlyIndexes = projectLinks
        .map((link, index) => (isValidUrl(link.trim()) ? index : null))
        .filter((index) => index !== null);

      setReadonlyFields(readonlyIndexes);
    } catch (error) {
      console.error("Failed to submit links:", error);
      toast.error("Failed to save project links. Try again.");
    }
  };

  const normalizeLinks = (projectLink) => {
    if (Array.isArray(projectLink)) return projectLink;
    if (typeof projectLink === "object") {
      return Object.values(projectLink);
    }
    return [];
  };

  useEffect(() => {
    if (apiData && Array.isArray(apiData.links)) {
      setProjectLinks(apiData.links.length > 0 ? apiData.links : [""]);
    }
  }, [apiData]);

  const handleRemoveLink = (indexToRemove) => {
    const updatedLinks = projectLinks.filter(
      (_, index) => index !== indexToRemove
    );
    setProjectLinks(updatedLinks.length > 0 ? updatedLinks : [""]);
  };

  const [uploadJobseekerProfilePicture] =
    useUploadJobseekerProfilePictureMutation();
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(userData.profileImage);
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show preview
    setPreviewUrl(URL.createObjectURL(file));

    // Prepare FormData
    const formData = new FormData();
    formData.append("profilePic", file);

    console.log("FormData:", formData);

    try {
      const response = await uploadJobseekerProfilePicture(formData).unwrap();
      toast.success("Profile picture updated!");
    } catch (err) {
      toast.error("Something went wrong.");
      console.error(err);
    }
  };

  // console.log("Api Data from JobSeekerProfile Component side", apiData);

  return (
    <div className=" w-[1300px] h-full bg-offwhite-bg  overflow-x-hidden py-8 flex flex-col gap-y-4">
      <div className="w-full   flex flex-col gap-y-8 ">
        {/* ------ top part ----- */}

        <div className=" flex gap-x-6 justify-between">
          {/* ----- left side ------ */}
          <div className=" rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 flex gap-x-6 items-center  px-12 py-4 w-[65%]  border border-lightgray-200">
            {/* ---- profile pic ---- */}

            <div className="flex flex-col gap-y-2">
              <div className="relative w-[175px] h-[175px] rounded-full overflow-hidden group">
                <img
                  src={previewUrl}
                  alt={userData.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="flex justify-center gap-x-4 items-center text-lightgray-text text-base">
                <label className="flex items-center gap-x-1 cursor-pointer">
                  Edit <MdEdit />
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
            </div>

            {/* ----- basic details ------ */}

            <div className="flex flex-col  w-full ">
              <h1 className="text-4xl font-bold pb-2 ">{userData.name}</h1>

              <div className="flex py-2 border-t border-lightgray-200 ">
                {/* -- left detail -- */}
                <div className="flex flex-col gap-y-3 border-r pr-3 border-lightgray-200">
                  {/* location */}
                  {userData.location && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.location}
                      </span>
                    </li>
                  )}

                  {/* education */}
                  {userData.education && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.education}
                      </span>
                    </li>
                  )}
                  {/* experince */}
                  {userData.experience && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.experience} experience
                      </span>
                    </li>
                  )}
                </div>

                {/* ---- right detail ---- */}

                <div className="flex flex-col gap-y-3 pl-3 w-[40%]">
                  {/* number */}
                  {userData.phoneNumber && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.phoneNumber}
                      </span>
                    </li>
                  )}
                  {/* email */}
                  {userData.email && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.email}
                      </span>
                    </li>
                  )}

                  {/* availability */}
                  {userData.availability && (
                    <li className="flex items-center gap-x-2">
                      <span className="text-lightgray-200 text-sm">
                        <FaSquareFull />
                      </span>
                      <span className="text-lightgray-text text-[12px]">
                        {userData.availability}
                      </span>
                    </li>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ---- right side ---- */}
          <div className="w-[340px]  rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 flex flex-col px-4 border border-lightgray-200">
            {/* --- views part ---- */}

            <div className="flex  py-2 w-full text-lg border-b border-lightgray-200  ">
              <li className="flex flex-col items-center w-full px-2 border-r border-lightgray-200">
                <span className="font-semibold">{userData.profileView}</span>
                <span className="font-normal text-lightgray-text">
                  Profile Views
                </span>
              </li>

              <li className="flex flex-col justify-center items-center w-full px-2">
                <button
                  className=" text-[12px] py-2 px-4 w-full bg-orange-100 rounded-[7px] text-white"
                  onClick={() => navigate("/community-profile-view")}
                >
                  Community Profile
                </button>
              </li>
            </div>

            {/* ---- link part ---- */}

            <div className="flex flex-col gap-y-2 text-[12px] py-4">
              <li className="flex flex-col gap-y-1 w-full px-2 font-extralight">
                {projectLinks === null ? (
                  <p className="text-sm text-lightgray-text">
                    Loading project links...
                  </p>
                ) : (
                  <>
                    {projectLinks.length > 0 && (
                      <>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-normal text-lightgray-text">
                            Project Links:
                          </span>

                          {projectLinks.length < maxLinks && (
                            <button
                              onClick={handleAddLink}
                              className="text-[12px] text-orange-100 font-medium"
                            >
                              + Add More
                            </button>
                          )}
                        </div>

                        {projectLinks.map((link, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-x-2 mb-2"
                          >
                            <input
                              type="url"
                              placeholder={`Enter project link ${index + 1}`}
                              value={link}
                              onChange={(e) =>
                                handleLinkChange(index, e.target.value)
                              }
                              readOnly={readonlyFields.includes(index)}
                              className={`w-full border border-lightgray-200 rounded-md px-3 py-2 text-sm text-darkgray-text 
    // ${
      readonlyFields.includes(index) ? "bg-gray-100 cursor-not-allowed" : ""
    }`}
                            />

                            {projectLinks.length > 1 && (
                              <button
                                onClick={() => handleRemoveLink(index)}
                                className="text-orange-100 text-xs font-medium hover:underline"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        ))}

                        <div className="flex justify-end mt-2">
                          <button
                            onClick={handleSubmitLinks}
                            className="text-[12px] py-1 px-3 bg-orange-100 text-white rounded-md"
                          >
                            Save
                          </button>
                        </div>
                      </>
                    )}
                  </>
                )}
                {Array.isArray(projectLinks) && projectLinks.length === 0 && (
                  <button
                    onClick={handleAddLink}
                    className="text-[12px] text-orange-100 font-medium"
                  >
                    + Add Project Link
                  </button>
                )}
              </li>
            </div>
          </div>
        </div>

        {/* ----- bottom part ----- */}

        <div
          className="w-full rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 py-4 px-6 flex flex-col gap-y-4 border border-lightgray-200
        "
        >
          {/* ------ tab ------ */}
          <div className="flex gap-x-10  border-b border-lightgray-200 ">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2  pb-1 text-[15px] font-semibold
                    ${
                      activeTab === tab
                        ? "border-orange-100"
                        : "border-white-100"
                    }
                    `}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ----- tab based component ---- */}

          <div className="rounded-[20px] pt-6 pb-10 px-6">
            {activeTab === "Overview" && (
              <Overview data={userData} setActiveTab={setActiveTab} />
            )}
            {activeTab === "Profile" && (
              <Profile profileData={apiData} setActiveTab={setActiveTab} />
            )}
            {activeTab === "Resume" && (
              <Resume profileData={apiData} setActiveTab={setActiveTab} />
            )}
            {activeTab === "Preferences" && (
              <Preferences profileData={apiData} setActiveTab={setActiveTab} />
            )}
            {activeTab === "Culture" && (
              <Culture profileData={apiData} setActiveTab={setActiveTab} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobseekerProfile;
