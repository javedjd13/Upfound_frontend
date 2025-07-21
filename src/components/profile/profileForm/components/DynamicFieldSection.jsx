import TextInput from "./TextInput";
import SelectInput from "./SelectInput";

const DynamicFieldSection = ({
  label,
  fields,
  register,
  errors,
  append,
  remove,
  fieldName,
  yearOptions,
  maxItems = 3,
  yearLabel = "graduationYear", //default fallback
  inputFields, // array of { name, label }
  disabled = false, // to control if fields are editable
}) => {
  return (
    <div className="flex flex-col gap-y-4">
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex gap-x-2 justify-between items-center"
        >
          {inputFields
            .filter(
              ({ name }) =>
                name !== "graduationYear" && name !== "graduationYear"
            ) // 👈 yahan filter
            .map(({ name, label: fieldLabel }) => (
              <div key={name} className="w-2xs">
                <TextInput
                  id={`${fieldName}.${index}.${name}`}
                  label={fieldLabel}
                  register={register}
                  required
                  disabled={disabled}
                  className="w-2xs"
                  errors={errors}
                />
              </div>
            ))}

          {/* Year dropdown (optional) */}
          {yearOptions &&
            inputFields.find(
              (f) => f.name === "graduationYear" || f.name === "graduationYear"
            ) && (
              <div className="w-[20%]">
                <SelectInput
                  id={`${fieldName}.${index}.${
                    inputFields.find(
                      (f) =>
                        f.name === "graduationYear" ||
                        f.name === "graduationYear"
                    ).name
                  }`}
                  label={yearLabel}
                  register={register}
                  disabled = {disabled}
                  // requiredMsg={`${yearLabel} is required`}
                  error={
                    errors?.[fieldName]?.[index]?.[
                      inputFields.find(
                        (f) =>
                          f.name === "graduationYear" ||
                          f.name === "graduationYear"
                      ).name
                    ]
                  }
                  options={yearOptions}
                />
              </div>
            )}

          {/* Add/Remove Buttons */}
          {fields.length < maxItems && (
            <button
              type="button"
              onClick={() =>
                append(
                  Object.fromEntries(
                    inputFields
                      .map(({ name }) => [name, ""])
                      .concat(
                        yearOptions
                          ? [
                              [
                                inputFields.find(
                                  (f) => f.name === "graduationYear"
                                )?.name || "graduationYear",
                                "",
                              ],
                            ]
                          : []
                      )
                  )
                )
              }
              className="text-orange-600 text-sm font-semibold self-center"
            >
              + Add more
            </button>
          )}
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default DynamicFieldSection;
