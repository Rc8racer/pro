import React from "react";
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';

const Breadcrumb = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-md text-gray-600 mb-3">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center">
          <span
            className={`${
              item.active ? "text-blue-600 font-medium hover:underline cursor-pointer" : ""
            }`}
          >
            {item.label}
          </span>
          {idx < items.length - 1 && (
            <ChevronRightOutlinedIcon className="w-4 h-4 mx-1 text-gray-400" />
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumb;
