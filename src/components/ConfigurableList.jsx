import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import KeyboardDoubleArrowLeftOutlinedIcon from "@mui/icons-material/KeyboardDoubleArrowLeftOutlined";
import KeyboardDoubleArrowRightOutlinedIcon from "@mui/icons-material/KeyboardDoubleArrowRightOutlined";
import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import IosShareOutlinedIcon from '@mui/icons-material/IosShareOutlined';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import ViewColumnOutlinedIcon from '@mui/icons-material/ViewColumnOutlined';
import { useNavigate } from "react-router-dom";
import DatePickerField from "./DatePickerField";

const renderers = {
  attendance: (value) => {
    const styles = {
      present: "bg-green-100 text-green-800 border border-green-800",
      absent: "bg-red-100 text-red-800 border border-red-800",
    };
    return (
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[value?.toLowerCase()] || "bg-gray-100 text-gray-800"
          }`}
      >
        {value}
      </span>
    );
  },
  default: (value) => <span>{value}</span>,
};

const ConfigurableList = ({ data, config }) => {
  const navigate = useNavigate();
  const [page, setPage] = useState(config?.pagination?.page || 1);
  const pageSize = config?.pagination?.pageSize || 5;

  // 🔹 Client-side pagination
  const totalPages = Math.ceil(data.length / pageSize);
  const startIdx = (page - 1) * pageSize;
  const endIdx = startIdx + pageSize;
  const currentData = config?.pagination?.serverSide
    ? data // server side => API will handle slicing
    : data.slice(startIdx, endIdx);

  // 🔹 Page Info
  const pageInfo = {
    page,
    totalPages: config?.pagination?.serverSide
      ? config.pagination.totalPages
      : totalPages,
    pageSize,
    total: data.length,
    from: startIdx + 1,
    to: Math.min(endIdx, data.length),
  };

  // 🔹 Handle Page Change
  const handlePageChange = (newPage) => {
    if (config?.pagination?.serverSide) {
      config.pagination.onPageChange(newPage, pageSize);
    } else {
      setPage(newPage);
    }
  };

  const [showColumns, setShowColumns] = useState(false);
  const [showExport, setShowExport] = useState(false);

  return (
    <div className="space-y-2">
      {config.toolbar.enabled && (
        <div className="flex justify-between items-center mb-5 gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <DatePickerField
              onChange={(val) =>
                console.log(val, 'value from datepicker')
              }
            />
          </div>
          <div className="flex items-center gap-2">
            {config?.toolbar?.config.columnManager && (
              <div className="relative">
                <button
                  onClick={() => setShowColumns((s) => !s)}
                  className="flex items-center gap-1 px-2 py-1 text-[#116AEF] border border-[#116AEF] rounded"
                >
                  <ViewColumnOutlinedIcon fontSize="small" />
                  <span>Columns</span>
                </button>
                {showColumns && (
                  <div className="absolute flex flex-col gap-y-3 bg-white border shadow-sm mt-1 p-4 right-0 w-[180px] rounded z-10">
                    {config.fields
                      .filter((field) => !config?.toolbar?.config?.columnManager?.exclude?.includes(field.key))
                      .map((field) => (
                        <label key={field.key} className="block text-sm cursor-pointer">
                          <input type="checkbox" className="accent-primary" defaultChecked />{" "}
                          {field.label}
                        </label>
                      ))}
                  </div>
                )}
              </div>
            )}

            {config?.toolbar?.config.filters && (
              <button
                onClick={config.toolbar.config.filters?.onClick || (() => { })}
                className="flex items-center gap-1 px-2 py-1 text-[#116AEF] border border-[#116AEF] rounded"
              >
                <FilterListOutlinedIcon fontSize="small" />
                <span>Filters</span>
              </button>
            )}

            {config?.toolbar?.config.export && (
              <div className="relative">
                <button
                  onClick={() => setShowExport((s) => !s)}
                  className="flex items-center gap-1 px-2 py-1 text-[#116AEF] border border-[#116AEF] rounded"
                >
                  <IosShareOutlinedIcon fontSize="1rem" />
                  <span>Export</span>
                </button>
                {showExport && (
                  <div className="absolute right-0 bg-white border shadow-md mt-1 p-2 rounded w-40 z-10">
                    {config.export.options.map((opt) => (
                      <div
                        key={opt.value}
                        className="cursor-pointer px-2 py-1 hover:bg-gray-100 text-sm"
                        onClick={() => config.export.onExport(opt.value, data)}
                      >
                        {opt.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {/* Header Row */}
      <div className="grid grid-cols-[repeat(9,minmax(120px,1fr))_120px] gap-1 bg-white text-sm text-primary font-semibold shadow-sm px-4 py-2 border-gray-100 rounded-md">
        {config.fields.map((field) => (
          <div key={field.key}>{field.label}</div>
        ))}
        {config.actions?.length > 0 && <div className="text-center">Action</div>}
      </div>

      {/* Data Rows */}
      {currentData.map((item, idx) => (
        <div
          key={idx}
          className="grid grid-cols-[repeat(9,minmax(120px,1fr))_120px] gap-1 items-center text-sm bg-white px-4 py-2 rounded-md shadow-sm border border-gray-100"
        >
          {config.fields.map((field) => (
            <div key={field.key}>
              {field.renderer
                ? renderers[field.renderer](item[field.key])
                : renderers.default(item[field.key])}
            </div>
          ))}

          {config.actions?.length > 0 && (
            <div className="flex justify-center gap-2">
              {config.actions.includes("view") && (
                <button className="p-1 hover:bg-gray-100 rounded-full"
                  onClick={() => navigate(`/attendance/view`)}>
                  <RemoveRedEyeIcon className="icon-size text-primary" />
                </button>
              )}
              {config.actions.includes("edit") && (
                <button className="p-1 hover:bg-gray-100 rounded-full">
                  <EditIcon className="icon-size text-primary" />
                </button>
              )}
              {config.actions.includes("delete") && (
                <button className="p-1 hover:bg-gray-100 rounded-full">
                  <DeleteIcon className="icon-size text-primary" />
                </button>
              )}
            </div>
          )}
        </div>
      ))}


      {/* Pagination (Server + Client) */}
      {config?.pagination && (
        <div className="flex justify-between items-center mt-4 text-sm p-3">
          <span>
            Showing {pageInfo.from} to {pageInfo.to} of {pageInfo.total} entries
          </span>
          <div className="flex items-center">
            {/* First */}
            <button
              disabled={pageInfo.page === 1}
              onClick={() => handlePageChange(1)}
              className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
            >
              <KeyboardDoubleArrowLeftOutlinedIcon className="icon-size" />
            </button>

            {/* Prev */}
            <button
              disabled={pageInfo.page === 1}
              onClick={() => handlePageChange(pageInfo.page - 1)}
              className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
            >
              <ChevronLeftOutlinedIcon className="icon-size" />
            </button>

            {/* Page Numbers */}
            {[...Array(pageInfo.totalPages || 0)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`px-4 py-1 border border-[#bbb] border-r-0 ${pageInfo.page === i + 1
                  ? "bg-primary border-primary text-white"
                  : ""
                  }`}
              >
                {i + 1}
              </button>
            ))}

            {/* Next */}
            <button
              disabled={pageInfo.page === pageInfo.totalPages}
              onClick={() => handlePageChange(pageInfo.page + 1)}
              className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
            >
              <ChevronRightOutlinedIcon className="icon-size" />
            </button>

            {/* Last */}
            <button
              disabled={pageInfo.page === pageInfo.totalPages}
              onClick={() => handlePageChange(pageInfo.totalPages)}
              className="px-2 py-1 border border-[#bbb] disabled:opacity-50"
            >
              <KeyboardDoubleArrowRightOutlinedIcon className="icon-size" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigurableList;
