import React, { useEffect } from "react";
import CreatePost from "../components/community/CreatePost";
import Banner from "../components/community/Banner";
import user from "../assets/userIcon2.jpg";
import postImg from "../assets/post-img.png";
import { useState } from "react";
import SinglePost from "../components/community/SinglePost";
import { AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import JobseekerModal from "../components/modals/JobseekerModal";
import RecruiterModal from "../components/modals/RecruiterModal";
// import { signout } from "../redux/slices/authSlice";
import { useDispatch } from "react-redux";
import { setNewUser } from "../redux/slices/authSlice";
import logoFall from "../assets/profile.png";
const postsData = {
  Popular: [
    {
      id: 1,
      title: "Popular Post 1",
      name: "Dhruva M",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 240,
      comments: 150,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 2,
      title: "Popular Post 2",
      name: "Anonymous User",

      // designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: user || logoFall,
      post_img: postImg,
      share: 6,
    },
    {
      id: 3,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 4,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 5,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: user,
      post_img: postImg,
      share: 6,
    },
  ],
  New: [
    {
      id: 6,
      title: "New Post 1",
      name: "John Doe",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 120,
      comments: 60,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 7,
      title: "New Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!
      
      #jobopening #frontenddeveloper"`,
      likes: 90,
      comments: 40,
      user: user,
      post_img: postImg,
      share: 6,
    },
  ],
};

const Community = () => {
  // const navigate = useNavigate();
  const userType = useSelector((state) => state.auth.userType);
  const newUser = useSelector((state) => state.auth.newUser);

  const [activeTab, setActiveTab] = useState("Popular");

  const [showModal, setShowModal] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    setShowModal(false); // reset on mount
    if (newUser) {
      const timer = setTimeout(() => {
        setShowModal(true);
        // dispatch(setNewUser(false));
      }, 3000);

      // console.log("useeffect mei aaya but conditon match  nhi hui")

      return () => clearTimeout(timer);
    }
  }, [newUser]);

  return (
    <div className="w-full flex flex-col lg:flex-row lg:gap-x-6 gap-y-6 overflow-x-hidden py-6 px-4 max-sm:mt-4">
      {/* ------ main community part ----- */}
      <div className="w-full lg:max-w-[900px] flex flex-col gap-y-6 max-sm:mt-5">
        {/* ----------- Create Post ---------- */}
        <div>
          <CreatePost />
        </div>

        {/* ----- Content ----- */}
        <div className="flex flex-col gap-y-4">
          {/* ----- filter tabs ------ */}
          <div className="flex gap-x-6 text-sm border-b border-[#787878] overflow-x-auto py-4">
            {Object.keys(postsData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2 transition-all duration-300 pb-1 whitespace-nowrap 
    font-urbanist font-semibold text-[16.77px] leading-[100%] tracking-[0%]
    ${
      activeTab === tab
        ? "border-orange-100 text-[#F25A29]"
        : "border-transparent text-[#949494]"
    }
  `}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ---- all posts ---- */}
          <div className="flex flex-col gap-y-6">
            {postsData[activeTab].map((post) => (
              <SinglePost data={post} key={post.id} />
            ))}
          </div>
        </div>
      </div>

      {/* ------- banner part (optional on mobile) ------- */}
      <div className="w-full max-w-[227px] hidden md:block">
        <Banner />
      </div>

      {/* ------- Modals ------- */}
      <AnimatePresence>
        {showModal && userType === "JOBSEEKER" && (
          <JobseekerModal isOpen={showModal} setShowModal={setShowModal} />
        )}
        {showModal && userType === "RECRUITER" && (
          <RecruiterModal isOpen={showModal} setShowModal={setShowModal} />
        )}
      </AnimatePresence>
    </div>

    // <div className="w-full flex lg:gap-x-8 gap-x-4 overflow-x-hidden py-6 ">
    //   {/* ------ main community part ----- */}
    //   <div className="w-[900px] flex flex-col gap-y-6">
    //     {/* ----------- Create Post ---------- */}
    //     <div>
    //       <CreatePost />
    //     </div>

    //     {/* ----- Content ----- */}

    //     <div className="flex flex-col gap-y-4 pl-4 ">
    //       {/* ----- filter tabs ------ */}

    //       <div className="flex gap-x-10 text-sm border-b-1 border-white-400">
    //         {Object.keys(postsData).map((tab) => (
    //           <button
    //             key={tab}
    //             onClick={() => setActiveTab(tab)}
    //             className={`border-b-3 transition-all duration-300 pb-1
    //               ${
    //                 activeTab === tab
    //                   ? "border-orange-100"
    //                   : "border-transparent"
    //               }
    //               `}
    //           >
    //             {tab}
    //           </button>
    //         ))}
    //       </div>

    //       {/* ----  all posts ---- */}

    //       <div className="flex flex-col gap-y-6">
    //         {postsData[activeTab].map((post) => (
    //           <SinglePost data={post} key={post.id} />
    //         ))}
    //       </div>
    //     </div>
    //   </div>

    //   {/* /* ------- banner part ------ * */}

    //   <div className="w-[270px] h-[700px]">
    //     <Banner />
    //   </div>

    //   {/* ------ JObSeeker MOdal ------- */}

    //   <AnimatePresence>
    //     {showModal && userType === "JOBSEEKER" && (
    //       <JobseekerModal isOpen={showModal} setShowModal={setShowModal} />
    //     )}

    //     {showModal && userType === "RECRUITER" && (
    //       <RecruiterModal isOpen={showModal} setShowModal={setShowModal} />
    //     )}
    //   </AnimatePresence>
    // </div>
  );
};

export default Community;
