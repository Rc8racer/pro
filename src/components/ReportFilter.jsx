import { useState } from "react";
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

export default function FilterDropdown() {
  const filterConfig = {
    Location: ["Chennai", "Bangalore", "Hyderabad"],
    Store: ["Store A", "Store B", "Store C"],
    Sales: ["> 10000", "< 5000", "Between 5000-10000"],
    Date: ["Today", "This Week", "This Month"],
    Profit: ["> 1000", "< 0", "Between 0-1000"],
  };

  const [showMainDropdown, setShowMainDropdown] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeFilter, setActiveFilter] = useState(null); // for showing dropdown below tag

  const handleFieldSelect = (field) => {
    const alreadyExists = selectedFilters.find((f) => f.field === field);
    if (!alreadyExists) {
      setSelectedFilters([...selectedFilters, { field, value: "" }]);
      setActiveFilter(field);
    }
    setShowMainDropdown(false);
  };

  const handleValueSelect = (value) => {
    const updated = selectedFilters.map((f) =>
      f.field === activeFilter ? { ...f, value } : f
    );
    setSelectedFilters(updated);
    setActiveFilter(null);
  };

  const removeFilter = (field) => {
    setSelectedFilters(selectedFilters.filter((f) => f.field !== field));
    if (activeFilter === field) setActiveFilter(null);
  };

  return (
    <div className="flex gap-3 p-2 bg-white shadow rounded-md w-100 relative">
      {/* Filter Button */}
      <div className="relative">
        <button
          onClick={() => {
            setShowMainDropdown(!showMainDropdown);
            setActiveFilter(null);
          }}
          className="bg-[#116AEF] px-4 py-1 rounded-full text-[14px] text-white cursor-pointer flex items-center gap-2"
        >
          Filter by
          <ExpandMoreOutlinedIcon
            className={`w-4 h-4 transition-transform icon-size ${
              showMainDropdown ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Main Dropdown */}
        {showMainDropdown && (
          <div className="absolute top-[110%] left-0 bg-white border border-gray-200 shadow-md rounded-md w-40 z-20">
            {Object.keys(filterConfig).map((field) => (
              <div
                key={field}
                onClick={() => handleFieldSelect(field)}
                className="px-4 py-2 hover:bg-purple-50 cursor-pointer text-gray-700 text-sm"
              >
                {field}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filter Tags + Value Dropdowns */}
      <div className="flex flex-wrap gap-3">
        {selectedFilters.map((filter) => (
          <div key={filter.field} className="relative">
            {/* Tag */}
            <div
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm border cursor-pointer ${
                filter.value
                  ? "bg-purple-100 text-[#8B4CEC] border-purple-300"
                  : "bg-gray-100 text-gray-600 border-gray-200"
              }`}
              onClick={() =>
                setActiveFilter(
                  activeFilter === filter.field ? null : filter.field
                )
              }
            >
              {filter.field}:{" "}
              <span className="font-medium">
                {filter.value || "Select..."}
              </span>
              <CloseOutlinedIcon
                onClick={(e) => {
                  e.stopPropagation();
                  removeFilter(filter.field);
                }}
                className="w-4 h-4 cursor-pointer icon-size hover:text-purple-700"
              />
            </div>

            {/* Dropdown Below Tag */}
            {activeFilter === filter.field && (
              <div className="absolute top-[120%] left-0 bg-white border border-gray-200 shadow-md rounded-md w-48 z-30">
                {filterConfig[filter.field].map((value) => (
                  <div
                    key={value}
                    onClick={() => handleValueSelect(value)}
                    className="px-4 py-2 hover:bg-purple-50 cursor-pointer text-gray-700 text-sm"
                  >
                    {value}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
