const RadioGroupInput = ({ label, disabled = false, name, options = [], register, error }) => {
  return (
    <div className="flex flex-col gap-y-1 w-max">
      {label && (
        <label className="profile-label" htmlFor={name}>
          {label}
        </label>
      )}

      <div className="flex gap-x-2">
        {options.map((option) => (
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
              className="cursor-pointer"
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