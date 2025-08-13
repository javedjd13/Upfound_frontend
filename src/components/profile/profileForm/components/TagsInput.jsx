// const TagsInput = ({
//   label,
//   tags,
//   setTags,
//   onKeyDown,
//   name,
//   error, // for showing error
//   required = false,
//   disabled = false,
// }) => {
//   const removeTag = (indexToRemove) => {
//     setTags(tags.filter((_, index) => index !== indexToRemove));
//   };

//   return (
//     <div className="flex flex-col gap-y-1 w-full">
//       <label className="profile-label">{label}</label>

//       {/* Input + Tags */}
//       <div className="flex flex-wrap items-center w-full border profile-input rounded-md px-2 py-2 min-h-[2rem]">
//         {tags.map((tag, index) => (
//           <div
//             key={index}
//             className="flex items-center gap-1 text-sm text-[#575757] border-[.0313rem] border-[#FFC099] px-2 py-[2px] rounded-[.3125rem] mr-2 mb-1 text-[.75rem]"
//           >
//             <span>{tag}</span>
//             <button
//               type="button"
//               onClick={() => removeTag(index)}
//               className="text-[#575757] font-bold"
//             >
//               ×
//             </button>
//           </div>
//         ))}

//         <input
//           type="text"
//           onKeyDown={onKeyDown}
//           className=""
//           placeholder={tags.length === 0 ? label : ""}
//         />
//       </div>

//       {/* Validation error */}
//       {error && <span className="text-red-500 text-sm">{error.message}</span>}

//       {/* Hidden input for react-hook-form validation */}
//       {required && (
//         <input
//           type="hidden"
//           name={name}
//           value={tags.length > 0 ? "valid" : ""}
//         />
//       )}
//     </div>
//   );
// };

// export default TagsInput;
const TagsInput = ({
  label,
  tags,
  setTags,
  onKeyDown,
  name,
  error,
  required = false,
  disabled = false,
}) => {
  const removeTag = (indexToRemove) => {
    if (!disabled) {
      setTags(tags.filter((_, index) => index !== indexToRemove));
    }
  };

  return (
    <div className="flex flex-col gap-y-1 w-full">
      <label className="profile-label">{label}</label>

      {/* Input + Tags */}
      <div className="flex flex-wrap items-center w-full border profile-input rounded-md px-2 py-2 min-h-[2rem] bg-white">
        {tags.map((tag, index) => (
          <div
            key={index}
            className="flex items-center gap-1 text-sm text-[#575757] border-[.0313rem] bg-[#FFF5F2] border-[#FFC099] px-2 py-[2px] rounded-[.3125rem] mr-2 mb-1 text-[.75rem]"
          >
            <span>{tag}</span>
            {!disabled && (
              <button
                type="button"
                onClick={() => removeTag(index)}
                className="text-[#575757] font-bold"
              >
                ×
              </button>
            )}
          </div>
        ))}

        {!disabled && (
          <input
            type="text"
            onKeyDown={onKeyDown}
            className="outline-none flex-grow min-w-[100px] bg-white"
            placeholder={tags.length === 0 ? label : ""}
          />
        )}
      </div>

      {/* Validation error */}
      {error?.message && (
        <span className="text-red-500 text-sm">{error.message}</span>
      )}

      {/* Hidden input for validation */}
      {required && (
        <input
          type="hidden"
          name={name}
          value={tags.length > 0 ? "valid" : ""}
        />
      )}
    </div>
  );
};

export default TagsInput;
