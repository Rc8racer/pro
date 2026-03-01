import React, { useState } from "react";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
} from "react-table";
import { useNavigate } from "react-router-dom";
import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";
import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";
import ClearIcon from "@mui/icons-material/Clear";
import IosShareOutlinedIcon from '@mui/icons-material/IosShareOutlined';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import ViewColumnOutlinedIcon from '@mui/icons-material/ViewColumnOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import KeyboardDoubleArrowRightOutlinedIcon from '@mui/icons-material/KeyboardDoubleArrowRightOutlined';
import ChevronLeftOutlinedIcon from '@mui/icons-material/ChevronLeftOutlined';
import KeyboardDoubleArrowLeftOutlinedIcon from '@mui/icons-material/KeyboardDoubleArrowLeftOutlined';
import clsx from 'clsx';
import Filter from "./Filter";

const Table = ({ columns, data, renderers = {}, onLinkClick, config, pageInfo }) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    rows,
    state,
    setGlobalFilter,
    allColumns,
  } = useTable(
    {
      columns,
      data,
      manualPagination: config?.pagination?.serverSide,
      pageCount: pageInfo?.totalPages || 0,
    },
    useGlobalFilter,
    useSortBy
  );

  const { globalFilter } = state;
  const [searchValue, setSearchValue] = useState("");
  const [showColumns, setShowColumns] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filteredData, setFilteredData] = useState(data);
  const navigate = useNavigate();

  const handleFilterApply = (filtered) => {
    setFilteredData(filtered);
  };  

  // 🔎 Search only when Enter is pressed
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      if (config?.pagination?.serverSide) {
        config.globalFilter.onSearch(searchValue);
      } else {
        setGlobalFilter(searchValue || undefined);
      }
    }
  };

  // ❌ Clear search
  const handleClearSearch = () => {
    setSearchValue("");
    if (config?.pagination?.serverSide) {
      config.globalFilter.onSearch("");
    } else {
      setGlobalFilter(undefined);
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      {config && (
        <div className="flex justify-between items-center mb-3 gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {config?.addButton?.show && (
              <button
                onClick={() => (navigate(config.addButton.route))}
                className="flex items-center gap-1 px-2 py-1 bg-primary text-white rounded shadow hover:bg-blue-700"
              >
                <AddOutlinedIcon fontSize="small" />
                <span>{config.addButton.label}</span>
              </button>
            )}

            {config?.globalFilter?.enabled && (
              <div className="relative flex items-center border border-gray-300 rounded px-2 py-1">
                <input
                  className="outline-none flex-1 text-sm"
                  placeholder="Search"
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                    if (e.target.value === "") {
                      if (config?.pagination?.serverSide) {
                        config.globalFilter.onSearch("");
                      } else {
                        setGlobalFilter(undefined);
                      }
                    }
                  }}
                  onKeyDown={handleSearch}
                />
                {searchValue && (
                  <button
                    onClick={handleClearSearch}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    <ClearIcon fontSize="small" />
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {config?.columnManager?.enabled && (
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
                    {allColumns.map(
                      (column) =>
                        !config.columnManager.exclude.includes(column.id) && (
                          <label key={column.id} className="block text-sm cursor-pointer">
                            <input type="checkbox" className="accent-primary" {...column.getToggleHiddenProps()} />{" "}
                            {column.Header}
                          </label>
                        )
                    )}
                  </div>
                )}
              </div>
            )}

            {config?.filters?.enabled && (
              <button
                onClick={() => setShowFilter((s) => !s)}
                className="flex items-center gap-1 px-2 py-1 text-[#116AEF] border border-[#116AEF] rounded"
              >
                <FilterListOutlinedIcon fontSize="small" />
                <span>Filters</span>
              </button>
            )}

            {config?.export?.enabled && (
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

      {showFilter && config?.filters?.enabled && (
        <Filter columns={columns} data={data} onFilter={handleFilterApply} />
      )}

      {/* Table */}
      <div className={clsx(
        'border-[#e5e3e3] tableContainer overflow-hidden',
        config && 'border rounded-lg'
      )}>
        <table
          {...getTableProps()}
          className="min-w-full text-sm text-left"
        >
          <thead className="bg-white">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    key={column.id}
                    className="px-3 py-3 text-primary font-semibold border-b border-[#ececec]"
                  >
                    {column.render("Header")}
                    <span>
                      {column.isSorted ? (
                        column.isSortedDesc ? (
                          <ArrowDownwardOutlinedIcon fontSize="small" />
                        ) : (
                          <ArrowUpwardOutlinedIcon fontSize="small" />
                        )
                      ) : null}
                    </span>
                  </th>
                ))}
                {config?.actions?.enabled && (
                  <th className="px-3 py-3 text-primary font-semibold border-b border-[#ececec]">
                    Action
                  </th>
                )}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()} className="bg-white">
            {rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} key={row.id} className="hover:bg-gray-50">
                  {row.cells.map((cell) => {
                    const col = cell.column;
                    const renderer = renderers[col.id];
                    const isLink = col.isLink;
                    return (
                      <td
                        {...cell.getCellProps()}
                        key={col.id}
                        className="px-3 py-3 border-b border-[#ececec]"
                      >
                        {isLink ? (
                          <button
                            onClick={() => onLinkClick?.(row.original, col.id)}
                            className="text-primary hover:underline font-medium"
                          >
                            {cell.value}
                          </button>
                        ) : renderer ? (
                          renderer(cell.value, row.original)
                        ) : (
                          cell.render("Cell")
                        )}
                      </td>
                    );
                  })}

                  {config?.actions?.enabled && (
                    <td className="px-3 py-3 border-b border-gray-200 flex gap-2">
                      {config.actions.buttons.map((btn) => (
                        <button
                          key={btn.label}
                          title={btn.label}
                          onClick={() => btn.onClick(row.original)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          {btn.icon}
                        </button>
                      ))}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
        {/* Pagination (Server + Client) */}
        {config?.pagination && (
          <div className="flex justify-between items-center mt-4 text-sm p-3">
            <span>
              Showing {pageInfo?.from} to {pageInfo?.to} of {pageInfo?.total} entries
            </span>
            <div className="flex items-center">
              {/* First */}
              <button
                disabled={pageInfo?.page === 1}
                onClick={() =>
                  config.pagination.serverSide
                    ? config.pagination.onPageChange(1, config.pagination.pageSize)
                    : config.pagination.onPageChange(1)
                }
                className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
              >
                <KeyboardDoubleArrowLeftOutlinedIcon className="icon-size" />
              </button>

              {/* Prev */}
              <button
                disabled={pageInfo?.page === 1}
                onClick={() =>
                  config.pagination.serverSide
                    ? config.pagination.onPageChange(pageInfo.page - 1, config.pagination.pageSize)
                    : config.pagination.onPageChange(pageInfo.page - 1)
                }
                className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
              >
                <ChevronLeftOutlinedIcon className="icon-size" />
              </button>

              {/* Page Numbers */}
              {[...Array(pageInfo?.totalPages || 0)].map((_, i) => (
                <button
                  key={i}
                  onClick={() =>
                    config.pagination.serverSide
                      ? config.pagination.onPageChange(i + 1, config.pagination.pageSize)
                      : config.pagination.onPageChange(i + 1)
                  }
                  className={`px-4 py-1 border border-[#bbb] border-r-0 ${pageInfo.page === i + 1 ? "bg-primary border-primary text-white" : ""
                    }`}
                >
                  {i + 1}
                </button>
              ))}

              {/* Next */}
              <button
                disabled={pageInfo?.page === pageInfo?.totalPages}
                onClick={() =>
                  config.pagination.serverSide
                    ? config.pagination.onPageChange(pageInfo.page + 1, config.pagination.pageSize)
                    : config.pagination.onPageChange(pageInfo.page + 1)
                }
                className="px-2 py-1 border border-[#bbb] border-r-0 disabled:opacity-50"
              >
                <ChevronRightOutlinedIcon className="icon-size" />
              </button>

              {/* Last */}
              <button
                disabled={pageInfo?.page === pageInfo?.totalPages}
                onClick={() =>
                  config.pagination.serverSide
                    ? config.pagination.onPageChange(pageInfo.totalPages, config.pagination.pageSize)
                    : config.pagination.onPageChange(pageInfo.totalPages)
                }
                className="px-2 py-1 border border-[#bbb] disabled:opacity-50"
              >
                <KeyboardDoubleArrowRightOutlinedIcon className="icon-size" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default Table;
