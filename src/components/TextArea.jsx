import React from "react";

const TextArea = ({ label, required, defaultValue = "", ...props }) => (
  <div className="w-full">
    <label className="block mb-1 text-sm font-medium">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      {...props}
      defaultValue={defaultValue}   // 👈 prefill on edit
      className="w-full border border-gray-300 rounded-lg p-2 outline-none"
      rows={4}
    />
  </div>
);

export default TextArea;
