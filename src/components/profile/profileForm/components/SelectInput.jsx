const SelectInput = ({
  id,
  label,
  options = [],
  register,
  requiredMsg,
  error,
  className = "",
  disabled = false,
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
        disabled={disabled}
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
