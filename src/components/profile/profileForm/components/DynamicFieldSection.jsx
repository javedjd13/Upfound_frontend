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
  yearLabel = "Year", //default fallback
  inputFields, // array of { name, label }
}) => {
  return (
    <div className="flex flex-col gap-y-4">
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex gap-x-2 justify-between items-center"
        >
          {inputFields.map(({ name, label: fieldLabel }) => (
            <div key={name} className="w-2xs">
              <TextInput
                id={`${fieldName}.${index}.${name}`}
                label={fieldLabel}
                register={register}
                required
                className="w-2xs"
                errors={errors}
              />
            </div>
          ))}

          {/* Year dropdown (optional) */}
          {yearOptions && (
            <div className="w-[20%]">
              <SelectInput
                id={`${fieldName}.${index}.year`} // dynamic field name
                label={yearLabel} // ✅ dynamic label
                register={register}
                requiredMsg={`${yearLabel} is required`}
                error={errors?.[fieldName]?.[index]?.year}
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
                      .concat(yearOptions ? [["year", ""]] : [])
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