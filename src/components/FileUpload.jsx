import React, { useState } from "react";

const FileUpload = ({ label, required, multiple, ...props }) => {
  const [fileName, setFileName] = useState("No file chosen");

  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    console.log(files, e)
    setFileName(files.map((f) => f.name).join(", ") || "No file chosen");
    if (props.onChange) props.onChange(e);
  };

  return (
    <div className="w-full">
      <label className="block mb-1 text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="file-input-wrapper">
        <button type="button" className="file-input-button">
          Choose File
        </button>
        <span className="file-input-label">{fileName}</span>
        <input
          type="file"
          multiple={multiple}
          {...props}
          name={props.name}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default FileUpload;