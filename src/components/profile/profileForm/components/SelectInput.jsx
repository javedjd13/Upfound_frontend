import { get } from "lodash";

const SelectInput = ({
  id,
  label,
  options = [],
  register,
  requiredMsg,
  error,
  className = "",
  errors = {}, // add this
  ...rest
}) => {
  const errorMessage = error?.message || get(errors, id)?.message; // ✅ handles both flat and nested errors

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
        {...register(id, requiredMsg ? { required: requiredMsg } : {})}
        defaultValue=""
        {...rest}
      >
        <option value="" disabled>
          Select
        </option>
        {options.map((opt, i) => (
          <option key={i} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>

      {errorMessage && (
        <span className="text-red-500 text-sm">{errorMessage}</span>
      )}
    </div>
  );
};

export default SelectInput;