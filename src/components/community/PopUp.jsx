import { useState } from "react";
import userIcon from "../../assets/userIcon.jpg";
import photo from "../../assets/photo.svg";
import videoIcon from "../../assets/video.svg";
import emojiIcon from "../../assets/emoji.svg";
import pollIcon from "../../assets/poll.svg";
import { BiRightArrowAlt } from "react-icons/bi";

const SharePostPopup = ({ onClose, onPost }) => {
  const [selectedCommunity, setSelectedCommunity] = useState(null); // ✅ Should be null or an object
  const [text, setText] = useState("");
  const [media, setMedia] = useState({ photo: null, video: null });
  const [poll, setPoll] = useState(null);
  const [emoji, setEmoji] = useState(null);
  const handlePost = () => {
    if (!selectedCommunity) return;

    // Pass selected community back to parent
    onPost(selectedCommunity);
    onClose(); // close popup
  };
  return (
    <div className="w-[90vw] max-w-xl mx-auto overflow-y-auto rounded-2xl bg-white py-4 sm:p-6 md:p-8">
      {/* Center: heading absolutely centered */}
      <p className="font-urbanist text-center font-semibold md:text-[28px] text-[1rem] leading-[100%] tracking-normal text-black">
        Share your thoughts
      </p>
      <div className="flex flex-col gap-4">
        {/* Top Row */}

        <div className="relative flex items-center justify-between px-4">
          {/* Left side: image + name */}

          <div className="flex items-center gap-3 z-10">
            <img
              src={userIcon}
              alt="User"
              className="rounded-full w-12 h-12 object-cover"
            />
            <p className="font-urbanist text-[#111116] font-semibold text-base leading-[12px] tracking-normal">
              Tyler Durden
            </p>
          </div>

          {/* Right side: empty spacer to balance */}
        </div>

        {/* Dropdown */}
        <select
          value={selectedCommunity}
          onChange={(e) => setSelectedCommunity(e.target.value)}
          className="w-fit bg-transparent focus:outline-none text-[#000000] md:text-base text-[.75rem] font-medium leading-[100%] tracking-normal font-urbanist cursor-pointer"
        >
          <option value="">Select community</option>
          <option value="Fintech">Fintech</option>
          <option value="Healthtech">Healthtech</option>
          <option value="AgriTech">AgriTech</option>
          <option value="D2C / E-commerce">D2C / E-commerce</option>
          <option value="Edtech">Edtech</option>
          <option value="AI/ML & Deep Tech">AI/ML & Deep Tech</option>
          <option value="HR Tech">HR Tech</option>
          <option value="Creator Economy">Creator Economy</option>
          <option value="Climate Tech">Climate Tech</option>
          <option value="SaaS">SaaS</option>
          <option value="Web3 & Blockchain">Web3 & Blockchain</option>
          <option value="Other Domains">Other Domains</option>
        </select>
        <div className="text-[#000000]">
          <p className="md:text-[30px] text-[1rem] font-semibold leading-[100%] tracking-normal text-black font-urbanist mb-1">
            What you wanna share now?
          </p>
          <textarea
            placeholder="Describe more!"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-40 md:text-[25px] text-[.75rem] font-normal leading-[100%] tracking-normal text-black placeholder:text-[#949494] focus:outline-none font-urbanist"
          />
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-[#949494]">
          <div className="flex items-center md:gap-6 gap-2 text-[#949392] md:text-sm ">
            <label className="flex items-center gap-1 cursor-pointer">
              <img src={photo} alt="photo icon" className="w-6 h-6" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setMedia({ ...media, photo: e.target.files[0] })
                }
                className="hidden"
              />
              <p className="md:text-[16px] text-[.75rem] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Photo
              </p>
            </label>

            <label className="flex items-center gap-1 cursor-pointer">
              <img src={videoIcon} alt="video icon" className="w-6 h-6" />
              <input
                type="file"
                accept="video/*"
                onChange={(e) =>
                  setMedia({ ...media, video: e.target.files[0] })
                }
                className="hidden"
              />
              <p className="md:text-[16px] text-[.75rem] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Video
              </p>
            </label>

            <button
              type="button"
              onClick={() => setPoll({ question: "", options: [] })}
              className="flex items-center gap-1"
            >
              <img src={pollIcon} alt="poll icon" className="w-6 h-6" />
              <p className="md:text-[16px] text-[.75rem] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Poll
              </p>
            </button>

            <button
              type="button"
              onClick={() => setEmoji("😊")}
              className="flex items-center gap-1"
            >
              <img src={emojiIcon} alt="emoji icon" className="w-6 h-6" />
              <p className="md:text-[16px] text-[.75rem] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Emoji
              </p>
            </button>
          </div>
          <button
            onClick={handlePost}
            className="flex items-center bg-[#F25A29] text-white px-5 py-2 rounded-full border-[0.2px] border-[#949494]  md:text-[20px] text-[.75rem] font-semibold leading-[100%] tracking-normal font-urbanist max-sm:h-[1.875rem] max-sm:w-[4rem]"
          >
            Post <BiRightArrowAlt className="ml-2 text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SharePostPopup;
