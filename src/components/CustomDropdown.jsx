import React, { useState, useEffect } from "react";
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';

const CustomDropdown = ({ label, required, options, defaultValue = "", onChange }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");

  // Prefill on edit
  useEffect(() => {
    if (defaultValue) {
      const prefillOption = options.find(opt => opt.value === defaultValue);
      if (prefillOption) setSelected(prefillOption.label);
    }
  }, [defaultValue, options]);

  const handleSelect = (option) => {
    setSelected(option.label);
    setOpen(false);
    onChange?.(option.value);
  };

  return (
    <div className="w-full relative">
      <label className="block mb-1 text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative cursor-pointer" onClick={() => setOpen(!open)}>
        <input
          readOnly
          value={selected}
          placeholder="Select"
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <KeyboardArrowDownOutlinedIcon className="icn" />
      </div>

      {open && (
        <div className="absolute w-full bg-white border rounded shadow-md mt-1 z-10">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => handleSelect(opt)}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
