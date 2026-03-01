// import React from "react";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";

// const DatePickerField = ({ name, label, required }) => {
//   const [value, setValue] = React.useState(null);

//   return (
//     <div className="w-full">
//       <LocalizationProvider dateAdapter={AdapterDateFns}>
//         <DatePicker
//           value={value}
//           onChange={(newValue) => setValue(newValue)}
//           slotProps={{ textField: { name, label, required, fullWidth: true } }}
//         />
//       </LocalizationProvider>
//     </div>
//   );
// };

// export default DatePickerField;

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const DatePickerField = ({ label, required }) => {
  const [date, setDate] = useState(null);

  return (
    <div className="w-full flex flex-col">
      <label>
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </label>
      <DatePicker
        selected={date}
        onChange={(d) => setDate(d)}
        className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
        placeholderText="MM/DD/YYYY"
      />
    </div>
  );
};

export default DatePickerField;