const TextareaInput = ({
  id,
  label,
  register,
  required,
  errors,
  height,
  disabled = false,
}) => (
  <div className="flex flex-col gap-y-1">
    <label htmlFor={id} className="profile-label">
      {label}
    </label>
    <textarea
      id={id}
       disabled={disabled}
      {...register(id, required && { required: `${label} is required` })}
      className={`profile-input font-sans ${height}`}
      placeholder={`Write a brief summary about yourself`}
    />
    {errors?.[id] && (
      <span className="text-red-500 text-[12px]">{errors[id].message}</span>
    )}
  </div>
);

export default TextareaInput;
