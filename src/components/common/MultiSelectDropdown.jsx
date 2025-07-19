import React, { useState , useRef } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";

const MultiSelectDropdown = ({
  label,
  options,
  value = [],
  onChange,
  onApply,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const dropdownRef = useRef(null);

    useOnClickOutside(dropdownRef, () => setIsOpen(false));

  // Detect if it's array of strings
  const isStringArray = typeof options[0] === "string";

  // console.log("options :", options);
  // console.log(isStringArray);

  // Helper: get label and value consistently
  const getLabel = (opt) => (isStringArray ? opt : opt.label);
  const getValue = (opt) => (isStringArray ? opt : opt.value);

  const toggleOption = (optionValue) => {
    const exists = isStringArray
      ? value.includes(optionValue)
      : value.some((v) => v.value === optionValue);

    const newValue = exists
      ? isStringArray
        ? value.filter((v) => v !== optionValue)
        : value.filter((v) => v.value !== optionValue)
      : isStringArray
      ? [...value, optionValue]
      : [...value, options.find((opt) => opt.value === optionValue)];

    onChange(newValue);
  };

  const handleReset = () => {
    onChange([]);
  };

  const filteredOptions = options.filter((opt) =>
    getLabel(opt).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      ref={dropdownRef}
      className="relative text-sm font-inter min-w-[220px]"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-full border border-lightgray-100 rounded-[7px] bg-white-100 py-2 px-4 pr-8 text-left font-semibold text-[12px] text-lightgray-text`}
      >
        {label} {value.length > 0 && `(${value.length})`}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs pointer-events-none">
          <IoIosArrowDown className="text-[.875rem] text-[#464646]" />
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-2 w-[240px] rounded-md border border-lightgray-100 bg-white-100 shadow-lg p-4">
          <input
            type="text"
            placeholder={`Search ${label.toLowerCase()}...`}
            className="w-full mb-3 border border-gray-300 rounded px-3 py-1.5 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="max-h-40 overflow-y-auto overflow-x-hidden space-y-2 mb-3">
            {filteredOptions.map((opt) => (
              <label
                key={getValue(opt)}
                className="flex items-center gap-2 text-[13px] cursor-pointer capitalize"
              >
                <input
                  type="checkbox"
                  checked={
                    isStringArray
                      ? value.includes(getValue(opt))
                      : value.some((v) => v.value === getValue(opt))
                  }
                  onChange={() => toggleOption(getValue(opt))}
                  className="cursor-pointer "
                />
                {getLabel(opt)} 
              </label>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={handleReset}
              className="text-lightgray-text text-xs underline"
            >
              Reset
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onApply?.(value);
              }}
              className="bg-orange-200 text-white-100 text-xs px-3 py-1 rounded"
            >
              Show Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
