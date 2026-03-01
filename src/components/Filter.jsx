// import { useState } from "react";
// import { Select, MenuItem, TextField, Button } from "@mui/material";
// // import YourDatePicker from "../components/YourDatePicker"; // use your date picker

// const Filter = ({ columns, data, onFilter }) => {
//   const [selectedColumn, setSelectedColumn] = useState("");
//   const [inputValue, setInputValue] = useState("");
//   const [dateValue, setDateValue] = useState(null);

//   const handleApply = () => {
//     let filtered = data;

//     if (selectedColumn) {
//       if (selectedColumn === "createdAt") {
//         filtered = data.filter((row) =>
//           dateValue ? row[selectedColumn] === dateValue : true
//         );
//       } else {
//         filtered = data.filter((row) =>
//           row[selectedColumn]
//             ?.toString()
//             .toLowerCase()
//             .includes(inputValue.toLowerCase())
//         );
//       }
//     }

//     onFilter(filtered);
//   };

//   return (
//     <div className="flex gap-2 items-center mb-3">
//       {/* Column Dropdown */}
//       <Select
//         size="small"
//         displayEmpty
//         value={selectedColumn}
//         onChange={(e) => setSelectedColumn(e.target.value)}
//       >
//         <MenuItem value="">Select Column</MenuItem>
//         {columns.map((col) => (
//           <MenuItem key={col.accessor} value={col.accessor}>
//             {col.Header}
//           </MenuItem>
//         ))}
//       </Select>

//       {/* Input or Date */}
//       {selectedColumn &&
//         (selectedColumn === "createdAt" ? (
//           // use your custom datepicker here
//           <TextField
//             type="date"
//             size="small"
//             value={dateValue || ""}
//             onChange={(e) => setDateValue(e.target.value)}
//           />
//           // <YourDatePicker value={dateValue} onChange={setDateValue} />
//         ) : (
//           <TextField
//             size="small"
//             placeholder="Enter value"
//             value={inputValue}
//             onChange={(e) => setInputValue(e.target.value)}
//           />
//         ))}

//       <Button variant="contained" onClick={handleApply}>
//         Apply
//       </Button>
//     </div>
//   );
// };

// export default Filter;


import React, { useState } from "react";
import { Select, MenuItem, TextField } from "@mui/material";

const Filter = ({ columns, data, onFilter }) => {
  const [selectedColumn, setSelectedColumn] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [dateValue, setDateValue] = useState("");

  const handleApply = () => {
    let filtered = data;

    if (selectedColumn) {
      const colDef = columns.find((c) => c.accessor === selectedColumn);

      if (colDef?.type === "date") {
        filtered = data.filter((row) =>
          dateValue ? row[selectedColumn] === dateValue : true
        );
      } else if (colDef?.type === "number") {
        filtered = data.filter(
          (row) => row[selectedColumn]?.toString() === inputValue
        );
      } else {
        // default text search
        filtered = data.filter((row) =>
          row[selectedColumn]
            ?.toString()
            .toLowerCase()
            .includes(inputValue.toLowerCase())
        );
      }
    }

    onFilter(filtered);
  };

  const handleReset = () => {
    setSelectedColumn("");
    setInputValue("");
    setDateValue("");
    onFilter(data); // reset to original
  };

  return (
    <div className="flex items-center gap-2 py-1 mb-3">
      {/* Column Dropdown */}
      <Select
        size="small"
        displayEmpty
        value={selectedColumn}
        onChange={(e) => setSelectedColumn(e.target.value)}
      >
        <MenuItem value="">Select Column</MenuItem>
        {columns.map((col) => (
          <MenuItem key={col.accessor} value={col.accessor}>
            {col.Header}
          </MenuItem>
        ))}
      </Select>

      {/* Input / Date */}
      {selectedColumn &&
        (() => {
          const colDef = columns.find((c) => c.accessor === selectedColumn);
          if (colDef?.type === "date") {
            return (
              <TextField
                type="date"
                size="small"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
              />
            );
          }
          return (
            <TextField
              size="small"
              placeholder="Enter value"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          );
        })()}

      {/* Actions */}
      <button onClick={handleApply} className="flex items-center gap-1 px-2 py-1 bg-primary text-white rounded shadow hover:bg-blue-700">
        Apply
      </button>
      <button onClick={handleReset} className="flex items-center gap-1 px-2 py-1 text-[#116AEF] border border-[#116AEF] rounded">
        Reset
      </button>
    </div>
  );
};

export default Filter;
