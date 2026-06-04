const months = [
  { label: "Jan", value: "Jan" },
  { label: "Feb", value: "Feb" },
  { label: "Mar", value: "Mar" },
  { label: "Apr", value: "Apr" },
  { label: "May", value: "May" },
  { label: "Jun", value: "Jun" },
  { label: "July", value: "Jul" },
  { label: "Aug", value: "Aug" },
  { label: "Sep", value: "Sep" },
  { label: "Oct", value: "Oct" },
  { label: "Nov", value: "Nov" },
  { label: "Dec", value: "Dec" },
];

const years = Array.from({ length: 20 }, (_, i) => 2025 - i);

const Field = ({
  label,
  name,
  register,
  type = "text",
  options = [],
  className = "w-full",
  disabled = false,
}) => {
  const isYear = label.toLowerCase().includes("year");
  const isMonth = label.toLowerCase().includes("month");

  return (
    <div className={className}>
      <p className="profile-label">{label}</p>
      {type === "select" ? (
        <select
          {...register(name)}
          className="profile-input font-sans w-full"
          defaultValue=""
          disabled={disabled}>
          <option value="" disabled>
            {label.includes("Month") ? "Month" : "Select"}
          </option>
          {options.map((opt, idx) => (
            <option
              key={isMonth || isYear ? opt.value ?? opt : opt}
              value={isMonth || isYear ? opt.value ?? opt : opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          {...register(name)}
          className="profile-input font-sans w-full"
          disabled={disabled}
        />
      )}
    </div>
  );
};

const ExperienceFields = ({
  fields,
  register,
  remove,
  append,
  disabled = false,
}) => {
  console.log("ExperienceFields props:--------------------------------->", {
    fields,
    register,
    remove,
    append,
    disabled,
  });
  return (
    <div className="flex flex-col gap-y-4">
      {/* Add More Button - Only for last row */}

      {/* 🔸 All Input Rows */}
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex flex-wrap justify-between items-end w-full">
          <Field
            label="Title"
            name={`experience.${index}.title`}
            register={register}
            disabled={disabled}
            className="max-w-40 w-full"
          />
          <Field
            label="Employment Type"
            name={`experience.${index}.employmentType`}
            register={register}
            type="select"
            disabled={disabled}
            options={["Full-Time", "Part-Time", "Internship", "Contract"]}
            className="max-w-[7.1875rem] w-full"
          />
          <Field
            label="Company"
            name={`experience.${index}.company`}
            register={register}
            disabled={disabled}
            className="w-[8.75rem]"
          />
          <Field
            label="Start Month"
            name={`experience.${index}.startMonth`}
            register={register}
            type="select"
            disabled={disabled}
            options={months}
            className="w-[5.9375rem]"
          />
          <Field
            label="Start Year"
            name={`experience.${index}.startYear`}
            register={register}
            type="select"
            disabled={disabled}
            options={years}
            className="w-[5.9375rem]"
          />
          <Field
            label="End Month"
            name={`experience.${index}.endMonth`}
            register={register}
            type="select"
            disabled={disabled}
            options={months}
            className="w-[5.9375rem]"
          />
          <Field
            label="End Year"
            name={`experience.${index}.endYear`}
            register={register}
            type="select"
            disabled={disabled}
            options={years}
            className="w-[5.9375rem]"
          />

          {/* 🔸 Remove Button per row */}
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-600 text-sm self-center">
              Remove
            </button>
          )}
        </div>
      ))}
      {/* 🔸 Add More Button - Top Right */}
      {fields.length < 3 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              append({
                title: "",
                employmentType: "",
                company: "",
                startMonth: "",
                startYear: "",
                endMonth: "",
                endYear: "",
              })
            }
            className="text-orange-600 text-sm font-semibold">
            + Add more
          </button>
        </div>
      )}
    </div>
  );
};

export default ExperienceFields;
