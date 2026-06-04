const RadioGroupInput = ({ label, disabled = false, name, options = [], register, error }) => {
  return (
    <div className="flex flex-col gap-y-1 w-max">
      {label && (
        <label className="profile-label" htmlFor={name}>
          {label}
        </label>
      )}

      {/* First row: male + female */}
      <div className="flex gap-x-4">
        {options
          .filter((opt) => opt.toLowerCase() !== "other")
          .map((option) => (
            <label
              key={option}
              htmlFor={`${name}-${option}`}
              className="flex items-center gap-x-2 text-sm profile-label-radio capitalize"
            >
              <input
                type="radio"
                id={`${name}-${option}`}
                value={option}
                {...register(name, { required: `${label} is required` })}
                className="cursor-pointer accent-[#F25A29]"
                disabled={disabled}
              />
              {option}
            </label>
          ))}
      </div>

      {/* Second row: only "other" */}
      <div className="mt-2">
        {options
          .filter((opt) => opt.toLowerCase() === "other")
          .map((option) => (
            <label
              key={option}
              htmlFor={`${name}-${option}`}
              className="flex items-center gap-x-2 text-sm profile-label-radio capitalize"
            >
              <input
                type="radio"
                id={`${name}-${option}`}
                value={option}
                {...register(name, { required: `${label} is required` })}
                className="cursor-pointer accent-[#F25A29]"
                disabled={disabled}
              />
              {option}
            </label>
          ))}
      </div>

      {error && <p className="text-red-500 text-sm">{error.message}</p>}
    </div>
  );
};

export default RadioGroupInput;
