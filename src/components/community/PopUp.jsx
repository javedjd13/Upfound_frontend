import { useState } from "react";
import userIcon from "../../assets/userIcon.jpg";
import photo from "../../assets/photo.svg";
import videoIcon from "../../assets/video.svg";
import emojiIcon from "../../assets/emoji.svg";
import pollIcon from "../../assets/poll.svg";
import { HiOutlineArrowRight } from "react-icons/hi";
import { BiRightArrowAlt } from "react-icons/bi";

const SharePostPopup = () => {
  const [selectedCommunity, setSelectedCommunity] = useState("");
  const [text, setText] = useState("");
  const [media, setMedia] = useState({ photo: null, video: null });
  const [poll, setPoll] = useState(null);
  const [emoji, setEmoji] = useState(null);

  return (
    <div className="w-full max-w-5xl overflow-y-auto  mx-auto rounded-2xl shadow-md bg-white p-6 md:p-8">
      {/* Center: heading absolutely centered */}
      <p className="font-urbanist text-center font-semibold text-[28px] leading-[100%] tracking-normal text-black">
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
          className="w-fit bg-transparent focus:outline-none text-[#000000] text-base font-medium leading-[100%] tracking-normal font-urbanist"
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
          <p className="text-[30px] font-semibold leading-[100%] tracking-normal text-black font-urbanist mb-1">
            What you wanna share now?
          </p>
          <textarea
            placeholder="Describe more!"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-40 text-[25px] font-normal leading-[100%] tracking-normal text-black placeholder:text-[#949494] focus:outline-none font-urbanist"
          />
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-[#949494]">
          <div className="flex items-center gap-6 text-[#949392] text-sm">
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
              <p className="text-[16px] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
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
              <p className="text-[16px] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Video
              </p>
            </label>

            <button
              type="button"
              onClick={() => setPoll({ question: "", options: [] })}
              className="flex items-center gap-1"
            >
              <img src={pollIcon} alt="poll icon" className="w-6 h-6" />
              <p className="text-[16px] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Poll
              </p>
            </button>

            <button
              type="button"
              onClick={() => setEmoji("😊")}
              className="flex items-center gap-1"
            >
              <img src={emojiIcon} alt="emoji icon" className="w-6 h-6" />
              <p className="text-[16px] font-semibold text-[#949392] leading-[100%] tracking-normal font-urbanist">
                Emoji
              </p>
            </button>
          </div>

          <button className="flex items-center bg-[#F25A29] text-white px-5 py-2 rounded-full border-[0.2px] border-[#949494]  text-[20px] font-semibold leading-[100%] tracking-normal font-urbanist">
            Post <BiRightArrowAlt className="ml-2 text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SharePostPopup;
