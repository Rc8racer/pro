import React from "react";

const Pagination = ({ pageInfo, config }) => {
  if (!config?.pagination) return null;

  const { serverSide, onPageChange, pageSize } = config.pagination;
  const { page, totalPages, from, to, total } = pageInfo || {};

  // 🔹 Common handler (server/client)
  const handlePageChange = (newPage) => {
    if (serverSide) {
      onPageChange?.(newPage, pageSize);
    } else {
      // client-side pagination: just update parent state
      onPageChange?.(newPage);
    }
  };

  return (
    <div className="flex justify-between items-center mt-4 text-sm">
      {/* Info */}
      <span>
        Showing {from} to {to} of {total} entries
      </span>

      {/* Controls */}
      <div className="flex items-center gap-1">
        {/* First */}
        <button
          disabled={page === 1}
          onClick={() => handlePageChange(1)}
          className="px-3 py-1 border border-r-0 rounded disabled:opacity-50"
        >
          «
        </button>

        {/* Prev */}
        <button
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
          className="px-3 py-1 border border-r-0 rounded disabled:opacity-50"
        >
          ‹
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages || 0)].map((_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i + 1)}
            className={`px-3 py-1 border rounded ${
              page === i + 1 ? "bg-primary text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={page === totalPages}
          onClick={() => handlePageChange(page + 1)}
          className="px-3 py-1 border border-r-0 rounded disabled:opacity-50"
        >
          ›
        </button>

        {/* Last */}
        <button
          disabled={page === totalPages}
          onClick={() => handlePageChange(totalPages)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Pagination;
