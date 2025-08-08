//import { IoMdClose } from "react-icons/io";
import { useEffect } from "react";
import profileLogo from "../assets/profilelogoo.jpg";
import sendIcon from "../assets/Vector.svg";

const MobileCommentDrawer = ({ onClose }) => {
  // Close drawer if background is clicked
  const handleBackgroundClick = (e) => {
    if (e.target.id === "drawer-bg") {
      onClose();
    }
  };

  // Prevent scrolling behind the drawer
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      id="drawer-bg"
      onClick={handleBackgroundClick}
      className="fixed inset-0 bg-black/50 z-50"
    >
      <div className="absolute bottom-0 w-full bg-white rounded-t-2xl max-h-[90%] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-[#949494]">
          <h2 className="text-base font-bold text-black">Comments</h2>
          <button onClick={onClose}>
            ×
          </button>
        </div>

        {/* Comments */}
        <div className="px-4 pt-4 pb-8 space-y-6">
          {/* Example Comment */}
          <div className="relative">
            <div className="flex items-start gap-3">
              <img
                src={profileLogo}
                alt="user"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-base font-bold text-black">Vishnu Hareesh</p>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-[#000000]">1:20</p>
                  <p className="text-xs text-[#000000] flex items-center gap-1">
                    <span className="text-xl">♡</span> 100
                  </p>
                </div>
                <p className="text-xs text-[#111115] leading-snug mt-1">
                  Amazing achievement! Your dedication to innovation in
                  healthcare is truly inspiring. Here's to many more
                  groundbreaking projects!
                </p>
                <button className="text-[10px] text-[#949494] mt-2">See reply (2)</button>
              </div>
            </div>

            {/* Replies */}
            <div className="ml-12 mt-4 space-y-4">
              {["Tyler", "Dhruva"].map((name, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <img
                    src={profileLogo}
                    alt="reply-user"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-black">{name}</p>
                    <p className="text-[10px] text-[#949494]">Great News!</p>
                    <button className="text-[10px] text-[#949494] mt-1">
                      Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Second Comment */}
          <div className="relative">
            <div className="flex items-start gap-3">
              <img
                src={profileLogo}
                alt="user"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-bold text-black">Babu Anthony</p>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-[#000000]">1:20</p>
                  <p className="text-xl text-[#000000]">♡</p>
                </div>
                <p className="text-xs text-[#111115] leading-snug mt-1">
                  Amazing achievement! Your dedication to innovation...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comment Input */}
        <div className="fixed bottom-0 left-0 w-full bg-white p-3 border-[#949494] border-t flex items-center gap-2">
          <input
            type="text"
            placeholder="Write your comment"
            className="flex-1 border border-[#949494] rounded-full px-4 py-2 text-sm outline-none"
          />
          <button
            type="submit"
            className="ml-3 font-urbanist bg-[#f15a24] text-white rounded-full md:w-8 md:h-8 flex h-6 w-6 items-center justify-center"
          >
            <img src={sendIcon} className=" text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileCommentDrawer;