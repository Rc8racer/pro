import React from "react";

const InputField = ({ label, required, icon, defaultValue = "", ...props }) => (
  <div className="w-full">
    <label className="block mb-1 text-sm font-medium">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      <input
        {...props}
        defaultValue={defaultValue} 
        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {icon && <span className="icn">{icon}</span>}
    </div>
  </div>
);

export default InputField;
