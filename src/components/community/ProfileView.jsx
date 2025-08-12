// import verifyBadge from "../../assets/verify badge.svg";
// import mszIcon from "../../assets/message-2-svgrepo-com 1.svg";
// import { useNavigate } from "react-router";
// const ProfileView = ({ user }) => {
//   const navigate = useNavigate(); // <-- use the hook
//   if (!user) {
//     return (
//       <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border text-center text-red-500">
//         User not found
//       </div>
//     );
//   }

//   return (
//     <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border text-[#333] md:h-96 h-full w-">
//       <div className="flex justify-between items-start flex-wrap md:gap-4 gap-2">
//         {/* Left side - profile image + name */}
//         <div className="flex items-center gap-4">
//           <img
//             src={user.user}
//             alt={user.name}
//             className="md:w-20 md:h-20 w-12.5 h-12.5 rounded-full object-cover"
//           />
//           <div>
//             <div className="flex items-center gap-2">
//               <h2 className="md:text-xl text-sm font-semibold">{user.name}</h2>
//               <img src={verifyBadge} className="text-[#4285F4] text-lg md:h-4.5 md:w-4.5 w-2 h-2.5" />
//             </div>
//             <p className="text-[#949494] md:text-sm text-[.5rem]">{user.designation}</p>
//           </div>
//         </div>

//         {/* Message button */}
//         <button
//           className="flex items-center gap-2 border border-[#949494] md:px-4 px-1.5 py-1.5 rounded-full 
//              md:text-[12px] text-[.375rem] leading-[100%] tracking-[0%] font-semibold font-urbanist 
//              text-[#949494] transition"
//           onClick={() => navigate("/chatui", { state: { user } })}
//         >
//           <img src={mszIcon} alt="message icon" className="md:w-4 md:h-4 w-2 h-2 " />
//           Message
//         </button>
//       </div>

//       {/* About Section */}
//       <div className="mt-6">
//         <h3 className="text-sm font-semibold text-gray-700 mb-1">About</h3>
//         <p className="md:text-sm text-[.5rem] text-gray-600 leading-relaxed">
//           A passionate management graduate currently working as Specialist HR
//           Ops for a Healthtech startup. I believe in learning new things which
//           help me to enhance my skills. I always have a keen interest and
//           eagerness to learn new things and take up new challenges required to
//           perform better. Always willing to take up any kind of opportunity that
//           allows me to showcase my skill and to grow in my career.
//         </p>
//       </div>

//       {/* Work Experience */}
//       <div className="mt-4">
//         <h3 className="md:text-sm text-[.5rem] font-semibold text-gray-700 mb-1">
//           Work Experience
//         </h3>
//         <ul className=" md:text-sm text-[.5rem] text-gray-600 space-y-1">
//           <li>
//             - Health Tech Consulting: Implemented digital health solutions
//           </li>
//           <li>- Data Analysis: Analyzed datasets for healthcare insights</li>
//           <li>- Healthcare Innovation: Developed innovative solutions</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default ProfileView;

import mszIcon from "../../assets/message-2-svgrepo-com 1.svg";
import verifyBadge from "../../assets/verify badge.svg";
import { useNavigate } from "react-router";

const ProfileView = ({ user }) => {
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-xl shadow border text-center text-red-500">
        User not found
      </div>
    );
  }

  return (
    // <div className="w-full max-w-3xl mx-auto bg-white p-4 sm:p-5 lg:p-6 rounded-xl shadow border text-[#333]">
    <div className="w-full max-w-3xl  bg-white p-6 rounded-xl shadow border text-[#333] h-auto">

      <div className="flex justify-between items-start flex-wrap gap-2 sm:gap-3 lg:gap-4">
        {/* Left side - profile image + name */}
        <div className="flex items-center gap-3 sm:gap-4">
          <img
            src={user.user}
            alt={user.name}
            className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-1 sm:gap-2">
              <h2 className="text-sm sm:text-base lg:text-xl font-semibold">{user.name}</h2>
              <img
                src={verifyBadge}
                alt="verified"
                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 lg:w-[18px] lg:h-[18px]"
              />
            </div>
            <p className="text-[#949494] text-[0.55rem] sm:text-xs lg:text-sm">{user.designation}</p>
          </div>
        </div>

        {/* Message button */}
        <button
          className="flex items-center gap-1 sm:gap-2 border border-[#949494] px-2 sm:px-3 lg:px-4 py-1 rounded-full text-[0.55rem] sm:text-xs lg:text-[12px] font-semibold font-urbanist text-[#949494] transition"
          onClick={() => navigate("/chatui", { state: { user } })}
        >
          <img
            src={mszIcon}
            alt="message icon"
            className="w-3 h-3 sm:w-4 sm:h-4"
          />
          Message
        </button>
      </div>

      {/* About Section */}
      <div className="mt-4 lg:mt-6">
        <h3 className="text-xs sm:text-sm font-semibold text-[#949494] mb-1">About</h3>
        <p className="text-[0.55rem] sm:text-xs lg:text-sm text-[#949494] leading-relaxed">
          A passionate management graduate currently working as Specialist HR
          Ops for a Healthtech startup. I believe in learning new things which
          help me to enhance my skills. I always have a keen interest and
          eagerness to learn new things and take up new challenges required to
          perform better. Always willing to take up any kind of opportunity that
          allows me to showcase my skill and to grow in my career.
        </p>
      </div>

      {/* Work Experience */}
      <div className="mt-3 lg:mt-4">
        <h3 className="text-[0.55rem] sm:text-xs lg:text-sm font-semibold text-[#949494] mb-1">
          Work Experience
        </h3>
        <ul className="text-[0.55rem] sm:text-xs lg:text-sm text-[#949494] space-y-1">
          <li>- Health Tech Consulting: Implemented digital health solutions</li>
          <li>- Data Analysis: Analyzed datasets for healthcare insights</li>
          <li>- Healthcare Innovation: Developed innovative solutions</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileView;
