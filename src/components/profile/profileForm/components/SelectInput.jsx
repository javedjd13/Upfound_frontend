// import { get } from "lodash";

// const SelectInput = ({
//   id,
//   label,
//   options = [],
//   register,
//   requiredMsg,
//   error,
//   className = "",
//   errors = {}, // add this
//   ...rest
// }) => {
//   const errorMessage = error?.message || get(errors, id)?.message; // ✅ handles both flat and nested errors

//   return (
//     <div className="flex flex-col gap-y-1 w-full">
//       {label && (
//         <label htmlFor={id} className="profile-label">
//           {label}
//         </label>
//       )}

//       <select
//         id={id}
//         className={`profile-input font-sans ${className}`}
//         register={register} // ✅ register is not a function, it's already result of register()
//         defaultValue=""
//         {...rest}
//       >
//         <option value="" disabled>
//           Select
//         </option>
//         {options.map((opt, i) => (
//           <option key={i} value={opt.value || opt}>
//             {opt.label || opt}
//           </option>
//         ))}
//       </select>

//       {errorMessage && (
//         <span className="text-red-500 text-sm">{errorMessage}</span>
//       )}
//     </div>
//   );
// };

// export default SelectInput;
// import { get } from "lodash"; // Not needed if error passed directly

const SelectInput = ({
  id,
  label,
  options = [],
  register,
  requiredMsg,
  error,
  className = "",
  registerOptions = {},
  ...rest
}) => {
  const isOptionsArrayOfObjects = options.length && typeof options[0] === "object";

  return (
    <div className="flex flex-col gap-y-1 w-full">
      {label && (
        <label htmlFor={id} className="profile-label">
          {label}
        </label>
      )}

      <select
        id={id}
        className={`profile-input font-sans ${className}`}
        {...register(id, {
          ...(requiredMsg && { required: requiredMsg }),
          ...registerOptions,
        })}
        defaultValue=""
        {...rest}
      >
        <option value="" disabled>
          Select
        </option>
        {options.map((opt, i) => (
          <option key={i} value={isOptionsArrayOfObjects ? opt.value : opt}>
            {isOptionsArrayOfObjects ? opt.label : opt}
          </option>
        ))}
      </select>

      {error && (
        <span className="text-red-500 text-sm">{error.message}</span>
      )}
    </div>
  );
};

export default SelectInput;
