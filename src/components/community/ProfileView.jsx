import verifyBadge from "../../assets/verify badge.svg";
import mszIcon from "../../assets/message-2-svgrepo-com 1.svg";
import { useNavigate } from "react-router";
const ProfileView = ({ user }) => {
  const navigate = useNavigate(); // <-- use the hook
  if (!user) {
    return (
      <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border text-center text-red-500">
        User not found
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border text-[#333] md:h-96 h-full w-">
      <div className="flex justify-between items-start flex-wrap md:gap-4 gap-2">
        {/* Left side - profile image + name */}
        <div className="flex items-center gap-4">
          <img
            src={user.user}
            alt={user.name}
            className="md:w-20 md:h-20 w-12.5 h-12.5 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="md:text-xl text-sm font-semibold">{user.name}</h2>
              <img src={verifyBadge} className="text-[#4285F4] text-lg md:h-4.5 md:w-4.5 w-2 h-2.5" />
            </div>
            <p className="text-[#949494] md:text-sm text-[.5rem]">{user.designation}</p>
          </div>
        </div>

        {/* Message button */}
        <button
          className="flex items-center gap-2 border border-[#949494] md:px-4 px-1.5 py-1.5 rounded-full 
             md:text-[12px] text-[.375rem] leading-[100%] tracking-[0%] font-semibold font-urbanist 
             text-[#949494] transition"
          onClick={() => navigate("/chatui", { state: { user } })}
        >
          <img src={mszIcon} alt="message icon" className="md:w-4 md:h-4 w-2 h-2 " />
          Message
        </button>
      </div>

      {/* About Section */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-1">About</h3>
        <p className="md:text-sm text-[.5rem] text-gray-600 leading-relaxed">
          A passionate management graduate currently working as Specialist HR
          Ops for a Healthtech startup. I believe in learning new things which
          help me to enhance my skills. I always have a keen interest and
          eagerness to learn new things and take up new challenges required to
          perform better. Always willing to take up any kind of opportunity that
          allows me to showcase my skill and to grow in my career.
        </p>
      </div>

      {/* Work Experience */}
      <div className="mt-4">
        <h3 className="md:text-sm text-[.5rem] font-semibold text-gray-700 mb-1">
          Work Experience
        </h3>
        <ul className=" md:text-sm text-[.5rem] text-gray-600 space-y-1">
          <li>
            - Health Tech Consulting: Implemented digital health solutions
          </li>
          <li>- Data Analysis: Analyzed datasets for healthcare insights</li>
          <li>- Healthcare Innovation: Developed innovative solutions</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileView;
