import { get } from "lodash"; // import lodash's get for nested error access

const TextInput = ({
  id,
  label,
  register,
  required,
  errors,
  className = "",
  ...rest
}) => {
  const errorMessage = get(errors, id)?.message; // safe access for nested errors

  return (
    <div className={`flex flex-col gap-y-1 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="profile-label">
          {label}
        </label>
      )}
      <input
        id={id}
        {...register(id, required ? { required: `${label} is required` } : {})}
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