import { BsThreeDotsVertical } from "react-icons/bs";
import { useRef, useState } from "react";
import useOutsideClick from "../hooks/useOutsideClick";

const PostHeader = ({ data, onEdit, onDelete, onProfileClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const user = data;

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
      setMenuOpen(false);
    }
  };
  const handleDelete = () => {
    if (onDelete) {
      onDelete();
      setMenuOpen(false);
    }
  };

  useOutsideClick(menuRef, () => setMenuOpen(false));

  return (
    <>
      <div className="flex justify-between items-start relative">
        {/* Profile Info */}
        <div className="flex items-center gap-3">
          <img
            src={user.user}
            alt={user.name}
            onClick={onProfileClick}
            className="md:w-12 md:h-12 w-6 h-6 rounded-full object-cover cursor-pointer"
          />
          <div>
            <h2 className="font-semibold text-sm md:text-base">{user.name}</h2>
            <p className="text-xs md:text-sm text-[#949494]">
              {user.designation}
            </p>
            <p className="text-[10px] text-[#949494] mt-1">
              {user.time || "8hr ago"}
            </p>
          </div>
        </div>

        {/* 3-dot menu */}
        <div className="relative" ref={menuRef}>
          <BsThreeDotsVertical
            className="text-[#949494] cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          />
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-28 h-20 bg-white border border-gray-200 shadow-md rounded-lg z-10">
              {/* {onEdit && ( */}
              <button
                onClick={handleEdit}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                Edit
              </button>
              {/* )} */}
              {/* {onDelete && ( */}
              <button
                onClick={handleDelete}
                className="block w-full text-left px-4 py-2 text-sm text-[#FA003F] "
              >
                Delete
              </button>
              {/* )} */}
            </div>
          )}
        </div>
      </div>
      {/* Description */}
      <div className="font-urbanist font-medium md:text-base text-[.625rem] text-[#949494] whitespace-pre-line">
        {data.desc}
        <br />
        <span className="text-[#3A3ADB] font-urbanist font-medium md:text-base text-[10px]">
          {data.tag}
        </span>
      </div>
    </>
  );
};

export default PostHeader;
