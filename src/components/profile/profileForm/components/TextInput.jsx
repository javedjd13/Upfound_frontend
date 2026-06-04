import { get } from "lodash";

const TextInput = ({
  id,
  label,
  register,
  required,
  errors,
  disabled = false,
  className = "",
  ...rest
}) => {
  const errorMessage = get(errors, id)?.message; // safe access for nested errors
  // 👇 Required if label is in the list
  const requiredLabels = ["First Name", "Last Name", "Education"];
  const validationRules = requiredLabels.includes(label)
    ? { required: `${label} is required` }
    : {};
  return (
    <div className={`flex flex-col gap-y-1 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="profile-label">
          {label}
        </label>
      )}
      <input
        id={id}
        disabled={disabled}
        // {...register(id, required ? { required: `${label} is required` } : {})}
         {...register(id, validationRules)}
        className="profile-input font-sans"
        {...rest}
      />
      {errorMessage && (
        <span className="text-red-500 text-sm">{errorMessage}</span>
      )}
    </div>
  );
};

export default TextInput;
