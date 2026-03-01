import React from "react";
import InputField from "./InputField";
import TextArea from "./TextArea";
import FileUpload from "./FileUpload";
import CustomDropdown from "./CustomDropdown";
import DatePickerField from "./DatePickerField";

const componentMapper = {
  input: InputField,
  textarea: TextArea,
  file: FileUpload,
  dropdown: CustomDropdown,
  date: DatePickerField
};

const DynamicForm = ({ fields, onSubmit, onDiscard, initialValues = {}, isEdit = false }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const values = Object.fromEntries(formData.entries());
    console.log(values, e);
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 formContainer">
      <div className="grid grid-cols-2 gap-4">
        {fields.map((field, i) => {
          const Component = componentMapper[field.type];
          const colSpanClass = field.type === "textarea" ? "col-span-2" : "";
          return (
            // <Component
            //   key={i}
            //   name={field.name}
            //   label={field.label}
            //   required={field.required}
            //   icon={field.icon}
            //   options={field.options}
            //   multiple={field.multiple}
            //   placeholder={field.placeholder}
            //   defaultValue={initialValues[field.name] || ""}
            // />
            <div key={i} className={colSpanClass}>
              <Component
                name={field.name}
                label={field.label}
                required={field.required}
                icon={field.icon}
                options={field.options}
                multiple={field.multiple}
                placeholder={field.placeholder}
                defaultValue={initialValues[field.name] || ""}
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-[#116AEF] text-white rounded hover:bg-[#1d4ed8]"
        >
          {isEdit ? "Update" : "Save"}
        </button>
        <button
          type="button"
          onClick={onDiscard}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Discard
        </button>
      </div>
    </form>
  );
};

export default DynamicForm;