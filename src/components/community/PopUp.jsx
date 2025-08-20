import { useState } from "react";
import userIcon from "../../assets/userIcon.jpg";
import photoIcon from "../../assets/photo.svg";
import videoIcon from "../../assets/video.svg";
import emojiIcon from "../../assets/emoji.svg";
import pollIcon from "../../assets/poll.svg";
import { BiRightArrowAlt } from "react-icons/bi";
import toast from "react-hot-toast";
import {
  useCreateCommunityPostMutation,
  useUpdateCommunityPostMutation,
} from "../../redux/apis/communityApi";
// import { useCreateCommunityPostMutation } from "../../redux/apis/communityApi";

const communities = [
  "Fintech",
  "Healthtech",
  "AgriTech",
  "D2C / E-commerce",
  "Edtech",
  "AI/ML & Deep Tech",
  "HR Tech",
  "Creator Economy",
  "Climate Tech",
  "SaaS",
  "Web3 & Blockchain",
  "Other Domains",
];

const SharePostPopup = ({ onClose, onPost, postToEdit, onUpdate }) => {
  const [createPost, { isLoading, isSuccess, error }] =
    useCreateCommunityPostMutation();
  const [updatePost, { isLoading: updating }] =
    useUpdateCommunityPostMutation();

  // const [selectedCommunity, setSelectedCommunity] = useState("");
  // const [text, setText] = useState("");
  const [media, setMedia] = useState({ photo: null, video: null });
  const [selectedCommunity, setSelectedCommunity] = useState(
    postToEdit?.communityName || ""
  );
  const [text, setText] = useState(postToEdit?.content || "");

  const [poll, setPoll] = useState(null);
  const [emoji, setEmoji] = useState(null);

  const [mediaFile, setMediaFile] = useState(null);

  const handleFileChange = (type, file) => {
    setMediaFile(file);
    setMedia((prev) => ({ ...prev, [type]: file }));
  };

  const handlePost = async () => {
    if (!selectedCommunity) {
      toast.error("Please select a community");
      return;
    }
    if (!mediaFile && !text.trim()) {
      toast.error("Please add some content");
      return;
    }

    const formData = new FormData();
    if (mediaFile) formData.append("file", mediaFile);
    formData.append(
      "mediaType",
      mediaFile?.type?.startsWith("video") ? "VIDEO" : "IMAGE"
    );
    formData.append("content", text);
    formData.append("communityName", selectedCommunity);

    try {
      const res = await createPost(formData).unwrap();
      toast.success("Post created successfully");
      onClose();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create post");
    }
  };

  const handleSubmit = async () => {
    if (!selectedCommunity) {
      toast.error("Please select a community");
      return;
    }
    if (!mediaFile && !text.trim()) {
      toast.error("Please add some content");
      return;
    }

    const formData = new FormData();
    if (mediaFile) formData.append("file", mediaFile);
    formData.append(
      "mediaType",
      mediaFile?.type?.startsWith("video") ? "VIDEO" : "IMAGE"
    );
    formData.append("content", text);
    formData.append("communityName", selectedCommunity);

    // try {
    //   if (postToEdit) {
    //     // EDIT MODE
    //     await updatePost({ id: postToEdit.id, formData }).unwrap();
    //     toast.success("Post updated successfully");
    //     onUpdate?.();
    //   } else {
    //     // CREATE MODE
    //     await createPost(formData).unwrap();
    //     toast.success("Post created successfully");
    //     onPost?.();
    //   }
    //   onClose();
    // } catch (err) {
    //   toast.error(err?.data?.message || "Something went wrong");
    // }
    if (postToEdit) {
      // EDIT MODE
      await updatePost({ id: postToEdit.id, formData }).unwrap();
      toast.success("Post updated successfully");
      onUpdate?.();
    } else {
      // CREATE MODE
      await createPost(formData).unwrap();
      toast.success("Post created successfully");
      onPost?.();
    }
    onClose();
  };

  return (
    <div className="w-[90vw] max-w-xl mx-auto overflow-y-auto rounded-2xl bg-white py-4 sm:p-6 md:p-8">
      {/* Heading */}
      <p className="font-urbanist text-center font-semibold md:text-[28px] text-[1rem] text-black">
        {postToEdit ? "Update your post" : "Share your thoughts"}
      </p>

      <div className="flex flex-col gap-4">
        {/* User Info */}
        <div className="relative flex items-center justify-between px-4">
          <div className="flex items-center gap-3 z-10">
            <img
              src={userIcon}
              alt="User"
              className="rounded-full w-12 h-12 object-cover"
            />
            <p className="font-urbanist text-[#111116] font-semibold text-base">
              Tyler Durden
            </p>
          </div>
        </div>

        {/* Community Dropdown */}
        <select
          value={selectedCommunity}
          onChange={(e) => setSelectedCommunity(e.target.value)}
          className="w-fit bg-transparent focus:outline-none text-[#000000] md:text-base text-[.75rem] font-medium font-urbanist cursor-pointer"
        >
          <option value="">Select community</option>
          {communities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Post Text */}
        <div className="text-[#000000]">
          <p className="md:text-[30px] text-[1rem] font-semibold mb-1 font-urbanist">
            What you wanna share now?
          </p>
          <textarea
            placeholder="Describe more!"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-40 md:text-[25px] text-[.75rem] font-normal placeholder:text-[#949494] focus:outline-none font-urbanist"
          />
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-[#949494]">
          {/* Media & Tools */}
          <div className="flex items-center md:gap-6 gap-2 text-[#949392]">
            <label className="flex items-center gap-1 cursor-pointer">
              <img src={photoIcon} alt="photo icon" className="w-6 h-6" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange("photo", e.target.files[0])}
                className="hidden"
              />
              <p className="md:text-[16px] text-[.75rem] font-semibold font-urbanist">
                Photo
              </p>
            </label>

            <label className="flex items-center gap-1 cursor-pointer">
              <img src={videoIcon} alt="video icon" className="w-6 h-6" />
              <input
                type="file"
                accept="video/*"
                onChange={(e) => handleFileChange("video", e.target.files[0])}
                className="hidden"
              />
              <p className="md:text-[16px] text-[.75rem] font-semibold font-urbanist">
                Video
              </p>
            </label>

            <button
              type="button"
              onClick={() => setPoll({ question: "", options: [] })}
              className="flex items-center gap-1"
            >
              <img src={pollIcon} alt="poll icon" className="w-6 h-6" />
              <p className="md:text-[16px] text-[.75rem] font-semibold font-urbanist">
                Poll
              </p>
            </button>

            <button
              type="button"
              onClick={() => setEmoji("😊")}
              className="flex items-center gap-1"
            >
              <img src={emojiIcon} alt="emoji icon" className="w-6 h-6" />
              <p className="md:text-[16px] text-[.75rem] font-semibold font-urbanist">
                Emoji
              </p>
            </button>
          </div>

          {/* Post Button */}
          <button
            // onClick={handlePost}
            // disabled={isLoading}
            onClick={handleSubmit}
            disabled={isLoading || updating}
            className="flex items-center bg-[#F25A29] text-white px-5 py-2 rounded-full border-[0.2px] border-[#949494] md:text-[20px] text-[.75rem] font-semibold font-urbanist max-sm:h-[1.875rem] max-sm:w-[4rem]"
          >
            {/* {isLoading ? "Posting..." : "Post"}
            <BiRightArrowAlt className="ml-2 text-2xl" /> */}
            {postToEdit
              ? updating
                ? "Updating..."
                : "Update"
              : isLoading
              ? "Posting..."
              : "Post"}
            <BiRightArrowAlt className="ml-2 text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SharePostPopup;
