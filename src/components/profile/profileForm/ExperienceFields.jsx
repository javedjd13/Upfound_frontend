const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const years = Array.from({ length: 20 }, (_, i) => 2025 - i);

const Field = ({
  label,
  name,
  register,
  type = "text",
  options = [],
  className = "w-full",
}) => {
  const isYear = label.toLowerCase().includes("year");
  const isMonth = label.toLowerCase().includes("month");

  return (
    <div className={className}>
      <p className="profile-label">{label}</p>
      {type === "select" ? (
        <select
          {...register(name, isYear || isMonth ? { valueAsNumber: true } : {})}
          className="profile-input font-sans w-full"
          defaultValue=""
        >
          <option value="" disabled>
            {label.includes("Month") ? "Month" : "Select"}
          </option>
          {options.map((opt, idx) => (
            // <option
            //   key={opt}
            //   value={isYear || isMonth ? idx + 1 : opt} // 👈 month = 1-based
            // >
            //   {opt}
            // </option>
            <option key={opt} value={isMonth ? idx + 1 : isYear ? opt : opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          {...register(name)}
          className="profile-input font-sans w-full"
        />
      )}
    </div>
  );
};

const ExperienceFields = ({ fields, register, remove, append }) => {
  return (
    <div className="flex flex-col gap-y-4">
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex flex-wrap gap-2 justify-between items-end w-full"
        >
          {/* Basic Fields */}
          <Field
            label="Title"
            name={`experience.${index}.title`}
            register={register}
            className="max-w-40 w-full"
          />
          <Field
            label="Employment Type"
            name={`experience.${index}.employmentType`}
            register={register}
            type="select"
            options={["Full-Time", "Part-Time", "Internship", "Contract"]}
            className="max-w-[7.1875rem] w-full"
          />
          <Field
            label="Company"
            name={`experience.${index}.company`}
            register={register}
            className="w-[8.75rem]"
          />

          {/* Start Date */}
          <Field
            label="Start Month"
            name={`experience.${index}.startMonth`}
            register={register}
            type="select"
            options={months}
            className="w-[5.9375rem]"
          />
          <Field
            label="Start Year"
            name={`experience.${index}.startYear`}
            register={register}
            type="select"
            options={years}
            className="w-[5.9375rem]"
          />

          {/* End Date */}
          <Field
            label="End Month"
            name={`experience.${index}.endMonth`}
            register={register}
            type="select"
            options={months}
            className="w-[5.9375rem]"
          />
          <Field
            label="End Year"
            name={`experience.${index}.endYear`}
            register={register}
            type="select"
            options={years}
            className="w-[5.9375rem]"
          />

          {/* Remove Button */}
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-600 text-sm self-center"
            >
              Remove
            </button>
          )}

          {/* Add More Button - Only for last row */}
          {index === fields.length - 1 && fields.length < 2 && (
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
              className=" text-orange-600 text-sm font-semibold self-center"
            >
              + Add more
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default ExperienceFields;
