import { useEffect } from "react";
import CreatePost from "../components/community/CreatePost";
import Banner from "../components/community/Banner";
import user from "../assets/userIcon2.jpg";
import postImg from "../assets/post-img.png";
import { useState } from "react";
import SinglePost from "../components/community/SinglePost";
import { AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import JobseekerModal from "../components/modals/JobseekerModal";
import RecruiterModal from "../components/modals/RecruiterModal";
import { useDispatch } from "react-redux";
import SharePostPopup from "../components/community/PopUp";
import CommunityBar from "../components/community/CommunityBar";
import { useNavigate, useParams } from "react-router";
import ProfileView from "../components/community/ProfileView";
import MobileBottomNav from "../components/common/MobileBottomNav";
import toast from "react-hot-toast";
import { postsData } from "../data/community-data/communityData";
import { useGetAllCommunityPostsQuery } from "../redux/apis/communityApi";
import Loader from "../components/common/Loader";
const Community = () => {
  const {
    data: apiResponse,
    isLoading,
    error,
    refetch,
  } = useGetAllCommunityPostsQuery();

  isLoading && <Loader />;
  error && console.log("Error fetching posts:", error);

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    return `${diffInHours}hr ago`;
  };
  const isNewPost = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    return diffInDays <= 7;
  };

  const [posts, setPosts] = useState({ Popular: [], New: [] });
  const [activeTab, setActiveTab] = useState("Popular");
  useEffect(() => {
    if (apiResponse?.status === "success" && apiResponse?.data) {
      // API dataformat
      const formattedPosts = apiResponse.data.map((post) => ({
        id: post.id,
        name: post.user.profile.name, // user name field
        desc: post.content,
        likes: post.likeCount,
        comments: post.commentCount,
        share: 0, // share count
        tag: `#${post.community}`,
        user: post.user.profile.avatar || "default-user-image.jpg", // default user image
        post_img: post.media?.[0]?.url || null, // media URL
        time: formatTime(post.createdAt), // time format
        designation:
          post.user.profile.designation ||
          "Hiring specialist | Marketing | Hiring Manager | Tech", // default designation
        mediaType: post.media?.[0]?.mediaType || null,
        // for ProfileView  additional fields added
        createdAt: post.createdAt,
        about: post.user.profile.about || "No description available",
      }));

      setPosts({
        Popular: formattedPosts,
        New: formattedPosts.filter((post) => isNewPost(post.createdAt)), // recent posts
      });
    }
  }, [apiResponse]);

  const [popupData, setPopupData] = useState(null);
  const [selectedCommunityBanner, setSelectedCommunityBanner] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const userType = useSelector((state) => state.auth.userType);
  const newUser = useSelector((state) => state.auth.newUser);

  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setShowModal(false); // reset on mount
    if (newUser) {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [newUser]);

  useEffect(() => {
    if (id) {
      const allPosts = [...posts.Popular, ...posts.New];
      const foundUser = allPosts.find(
        (post) => post.id.toString() === id.toString()
      );
      setSelectedUser(foundUser || null);
    } else {
      setSelectedUser(null);
    }
  }, [id, posts]);

  const handleProfileClick = (post) => {
    setSelectedUser(post);
    navigate(`/community/view-profile/${post.id}`);
  };

  // for Create post
  const handleCreate = () => {
    setPopupData({ mode: "create" });
  };

  // for Edit post
  const handleEdit = (post) => {
    setPopupData({ mode: "edit", post });
  };

  // for Delete post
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
              <CreatePost onOpenPopup={handleCreate} />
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
  `}>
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
                  onProfileClick={() => handleProfileClick(post)}
                  onDelete={() => handleDelete(post.id, activeTab)}
                  onEdit={() => handleEdit(post)}
                />
              ))}
            </div>

            {/* <div className="flex flex-col gap-y-6 max-h-[500px] overflow-y-auto pr-2">
        {postsData[activeTab].map((post) => (
          <SinglePost
            data={post}
            key={post.id}
            onProfileClick={() =>
              navigate(`/community/view-profile/${post.id}`)
            }
          />
        ))}
      </div> */}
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
              onClick={() => setPopupData(null)}>
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#FFFFFF] rounded-2xl shadow-lg  md:max-w-2xl w-[95%] mx-auto"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "0.5px solid #949392",
                  boxShadow: "-60px 100px 100px 0px #00000080",
                }}>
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
