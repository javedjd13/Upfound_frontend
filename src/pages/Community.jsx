import { useEffect } from "react";
import CreatePost from "../components/community/CreatePost";
import Banner from "../components/community/Banner";
import user from "../assets/userIcon2.jpg";
import userLogo from "../assets/user_logo.jpg";
import postImg from "../assets/post-img.png";
import { useState } from "react";
import SinglePost from "../components/community/SinglePost";
import { AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import JobseekerModal from "../components/modals/JobseekerModal";
import RecruiterModal from "../components/modals/RecruiterModal";
import { useDispatch } from "react-redux";
import logoFall from "../assets/profile.png";
import SharePostPopup from "../components/community/PopUp";
import CommunityBar from "../components/community/CommunityBar";
import { useNavigate, useParams } from "react-router";
import ProfileView from "../components/community/ProfileView";
import MobileBottomNav from "../components/common/MobileBottomNav";
import toast from "react-hot-toast";

const postsData = {
  Popular: [
    {
      id: 1,
      title: "Popular Post 1",
      name: "Dhruva M",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 240,
      comments: 150,
      tag: `#jobopening #frontenddeveloper"`,

      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 2,
      title: "Popular Post 2",
      name: "Anonymous User",

      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      tag: `#jobopening #frontenddeveloper"`,

      comments: 90,
      user: logoFall,
      post_img: postImg,
      share: 6,
    },
    {
      id: 3,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      tag: `#jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
    {
      id: 4,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,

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

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,

      user: userLogo,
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

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 120,
      tag: `#jobopening #frontenddeveloper"`,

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

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 90,
      tag: `#jobopening #frontenddeveloper"`,

      comments: 40,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
  ],
};

const Community = () => {
  // const navigate = useNavigate();
  const [posts, setPosts] = useState(postsData);
  // const [editingPost, setEditingPost] = useState(null); // null = no popup open
  const [popupData, setPopupData] = useState(null);
  const [selectedCommunityBanner, setSelectedCommunityBanner] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const userType = useSelector((state) => state.auth.userType);
  const newUser = useSelector((state) => state.auth.newUser);

  const [activeTab, setActiveTab] = useState("Popular");
  const [showModal, setShowModal] = useState(false);
  // const [showPostPopup, setShowPostPopup] = useState(false);
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setShowModal(false); // reset on mount
    if (newUser) {
      const timer = setTimeout(() => {
        setShowModal(true);
        // dispatch(setNewUser(false));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [newUser]);

  useEffect(() => {
    if (id) {
      const allPosts = [...postsData.Popular, ...postsData.New];
      const foundUser = allPosts.find(
        (post) => post.id.toString() === id.toString()
      );
      setSelectedUser(foundUser || null);
    } else {
      setSelectedUser(null);
    }
  }, [id]);

  const handleProfileClick = (post) => {
    setSelectedUser(post);
    navigate(`/community/view-profile/${post.id}`);
  };

  // Create naya post open karne ke liye
  const handleCreate = () => {
    setPopupData({ mode: "create" });
  };

  // Edit karne ke liye
  const handleEdit = (post) => {
    setPopupData({ mode: "edit", post });
  };

  // Delete same rahega
  const handleDelete = (postId, tab) => {
    setPosts((prev) => ({
      ...prev,
      [tab]: prev[tab].filter((post) => post.id !== postId),
    }));
    toast.success("Post deleted successfully!");
  };

  return (
    <div className="w-full flex flex-col lg:flex-row lg:gap-x-12 gap-y-6 overflow-x-hidden py-6  max-lg:mt-12.5 items-start">
      {/* ------ main community part ----- */}
      {/* profile view part */}
      {selectedUser && <ProfileView user={selectedUser} />}

      {!selectedUser && (
        <div className="w-full lg:max-w-3xl flex flex-col gap-y-6 max-sm:mt-5">
          {/* ----- CreatePost + Tabs + Posts ----- */}

          <div>
            {selectedCommunityBanner ? (
              <>
                <CommunityBar
                  selectedCommunityBanner={selectedCommunityBanner}
                />
                {/* Share Input */}
                <div className="mt-5 flex justify-center max-sm:hidden">
                  <input
                    type="text"
                    placeholder="Share your thoughts"
                    className="w-4/5 bg-white  min-h-12 border-[0.5px] border-[#949494] rounded-[32px] px-4 py-2 text-sm outline-none font-urbanist"
                    onClick={() => setShowPostPopup(true)} // add this line
                    readOnly
                  />
                </div>
              </>
            ) : (
              <CreatePost
                onOpenPopup={handleCreate}
                // onOpenPopup={() => setShowPostPopup(true)}
              />
            )}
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
    font-urbanist font-semibold md:text-[16.77px] text-[.75rem] leading-[100%] tracking-[0%]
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
              {posts[activeTab].map((post) => (
                <SinglePost
                  data={post}
                  key={post.id}
                  onProfileClick={
                    () =>
                      // navigate(`/community/view-profile/${post.id}`)
                      handleProfileClick(post) // ✅ view profile
                  }
                  onDelete={() => handleDelete(post.id, activeTab)} // ✅ delete
                  // onEdit={() => handleEdit(post, activeTab)} // ✅ edit
                  onEdit={() => handleEdit(post)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ------- banner part (optional on mobile) ------- */}
      <div className="w-full max-w-[302px] hidden md:block">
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
        <AnimatePresence>
          {popupData && (
            <div
              className="fixed inset-0 bg-transparent border-[.0313rem] border-[#949392] bg-opacity-50 z-50 flex justify-center items-center"
              style={{ boxShadow: "-60px 100px 100px 0px #00000080" }}
              onClick={() => setPopupData(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#FFFFFF] rounded-2xl shadow-lg  md:max-w-2xl w-[95%] mx-auto"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "0.5px solid #949392",
                  boxShadow: "-60px 100px 100px 0px #00000080",
                }}
              >
                <SharePostPopup
                  mode={popupData.mode}
                  defaultData={popupData.post}
                  onClose={() => setPopupData(null)}
                  onSubmit={(desc) => {
                    if (popupData.mode === "create") {
                      const newPost = {
                        id: Date.now(),
                        name: "New User",
                        desc,
                        likes: 0,
                        comments: 0,
                        share: 0,
                        tag: "#new",
                        user: user,
                        post_img: postImg,
                      };
                      setPosts((prev) => ({
                        ...prev,
                        [activeTab]: [newPost, ...prev[activeTab]],
                      }));
                      toast.success("Post created successfully!");
                    } else if (popupData.mode === "edit") {
                      setPosts((prev) => ({
                        ...prev,
                        [activeTab]: prev[activeTab].map((p) =>
                          p.id === popupData.post.id ? { ...p, desc } : p
                        ),
                      }));
                      toast.success("Post updated successfully!");
                    }
                    setPopupData(null);
                  }}
                />
              </div>
            </div>
          )}
        </AnimatePresence>
      </AnimatePresence>
      {/* Mobile Bottom Navbar */}
      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
};

export default Community;
