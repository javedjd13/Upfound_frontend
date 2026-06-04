import Upfound from "../../assets/upfound.png";
import { useNavigate } from "react-router";
// import { useSelector } from "react-redux";
import logo from "../../assets/upfound-logo.svg";
import { MdArrowOutward } from "react-icons/md";

const HomeNav = ({ setShowLoginModal, showModal, setShowModal }) => {
  // const token = useSelector((state) => state.auth.token);
  const navigate = useNavigate();

  const handleClick = () => {
    setShowLoginModal(true);
  };

  const navlinks = [
    {
      id: 1,
      title: "Home",
      path: "/",
      noPath: false,
    },
    {
      id: 2,
      title: "Startups",
      noPath: true,
      path: "/",
    },
    {
      id: 3,
      title: "About Us",
      noPath: true,
      path: "/",
    },
    {
      id: 4,
      title: "Contact Us",
      path: "/contact-us",
      noPath: true,
    },
  ];

  // State to control mobile navigation visibility
  // const [openNav, setOpenNav] = useState(false);

  return (
    <div className=" w-full bg-black-100 text-white-100 py-4 text-base font-semibold">
      {/* ------- navbar container ---------- */}
      <nav className="w-11/12 mx-auto py-8 flex flex-col sm:flex-row justify-between items-center gap-8 sm:gap-0">
        {/* ------- Logo ------ */}
        <div className="w-[50px] h-[36px] md:w-[56px] md:h-[42px] ">
          <img
            src={logo}
            alt="UpFound Logo"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ---- nav links ---- */}

        <div className="hidden md:flex items-center xmd:gap-x-8 gap-x-6  ">
          {navlinks.map((link) => (
            <div
              onClick={() => {
                // if (link.noPath) {
                //   setShowModal(!showModal);
                // } else {
                navigate(link.path);
                // }
              }}
              key={link.id}>
              <span
                key={link.id}
                // to={link.path}
                className=" transition-all duration-300 ease-in-out  border-anime cursor-pointer  ">
                {link.title}
              </span>
            </div>
          ))}
        </div>

        {/* ------ auth btns ------ */}
        <div className="flex flex-col sm:flex-row items-center gap-8">
          {/* <button
            onClick={handleClick}
            className="w-full sm:w-auto px-5 py-2 text-sm sm:text-base border rounded-[.625rem] border-gray-300 bg-white">
            Looking for your next role?
          </button>

          <button
            onClick={handleClick}
            className="w-full sm:w-auto px-5 py-2 text-sm sm:text-base border rounded-lg border-black bg-black text-white">
            Looking to hire talent?
          </button> */}
          <button
            onClick={handleClick}
            className="text-white-100 hover:text-orange-100 transition-all duration-300 w-max">
            Login
          </button>

          <button
            onClick={handleClick}
            className="flex items-center gap-x-2 text-white-100 hover:text-orange-100 transition-all duration-300 w-max">
            Sign Up
            <span>
              <MdArrowOutward className="text-lg" />
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomeNav;
