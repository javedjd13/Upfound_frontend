import React, { useEffect } from "react";
import CreatePost from "../components/community/CreatePost";
import Banner from "../components/community/Banner";
import user from "../assets/user.png";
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

const postsData = {
  Popular: [
    {
      id: 1,
      title: "Popular Post 1",
      name: "Joseph",
      designation: "Manager",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.... Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit",
      likes: 240,
      comments: 150,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 2,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Manager",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.... Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit",
      likes: 180,
      comments: 90,
      user: user,
      post_img: postImg,
      share: 6,
    },
  ],
  New: [
    {
      id: 3,
      title: "New Post 1",
      name: "Joseph",
      designation: "Manager",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.... Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit",
      likes: 120,
      comments: 60,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 4,
      title: "New Post 2",
      name: "Joseph",
      designation: "Manager",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.... Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit",
      likes: 90,
      comments: 40,
      user: user,
      post_img: postImg,
      share: 6,
    },
  ],
  "For You": [
    {
      id: 5,
      title: "Recommended Post 1",
      name: "Joseph",
      designation: "Manager",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.... Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore....Lorem ipsum dolor sit",
      likes: 300,
      comments: 200,
      user: user,
      post_img: postImg,
      share: 6,
    },
  ],
};
console.log("🚀 ~ postsData:", postsData)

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
    <div className="w-full flex gap-x-8  overflow-x-hidden py-6 ">
      {/* ------ main community part ----- */}
      <div className="w-[900px] flex flex-col gap-y-6">
        {/* ----------- Create Post ---------- */}
        <div>
          <CreatePost />
        </div>

        {/* ----- Content ----- */}

        <div className="flex flex-col gap-y-4 pl-4 ">
          {/* ----- filter tabs ------ */}

          <div className="flex gap-x-10 text-sm border-b-1 border-white-400">
            {Object.keys(postsData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-3 transition-all duration-300 pb-1
                  ${
                    activeTab === tab
                      ? "border-orange-100"
                      : "border-transparent"
                  }
                  `}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ----  all posts ---- */}

          <div className="flex flex-col gap-y-6">
            {postsData[activeTab].map((post) => (
              <SinglePost data={post} key={post.id} />
            ))}
          </div>
        </div>
      </div>

      {/* /* ------- banner part ------ * */}

      <div className="w-[270px] h-[700px]">
        <Banner />
      </div>

      {/* ------ JObSeeker MOdal ------- */}

      <AnimatePresence>
        {showModal && userType === "JOBSEEKER" && (
          <JobseekerModal isOpen={showModal} setShowModal={setShowModal} />
        )}

        {showModal && userType === "RECRUITER" && (
          <RecruiterModal isOpen={showModal} setShowModal={setShowModal} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Community;
