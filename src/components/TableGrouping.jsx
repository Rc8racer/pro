import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { ChevronRight, ExpandMore } from "@mui/icons-material";

const columns = [
  {
    accessorKey: "vendor",
    header: "Vendor Name",
    cell: ({ row, getValue }) => (
      <div
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={row.getToggleExpandedHandler()}
      >
        {row.getCanExpand() ? (
          row.getIsExpanded() ? (
            <ExpandMore fontSize="small" />
          ) : (
            <ChevronRight fontSize="small" />
          )
        ) : null}
        {getValue()}
      </div>
    ),
  },
  { accessorKey: "poId", header: "PO ID" },
  { accessorKey: "product", header: "Product Name" },
  { accessorKey: "quantity", header: "Quantity" },
  { accessorKey: "unitPrice", header: "Unit Price ($)" },
  { accessorKey: "totalPrice", header: "Total Price ($)" },
  { accessorKey: "purchaseDate", header: "Purchase Date" },
  { accessorKey: "deliveryDate", header: "Delivery Date" },
  { accessorKey: "status", header: "Payment Status" },
];

const data = [
  {
    vendor: "Fresh Farms",
    poId: "PO12345",
    product: "Apples",
    quantity: 100,
    unitPrice: "$1.00",
    totalPrice: 100,
    purchaseDate: "Jan 08, 2025",
    deliveryDate: "Jan 10, 2025",
    status: "Paid",
  },
  {
    vendor: "Fresh Farms",
    poId: "PO12349",
    product: "Bananas",
    quantity: 120,
    unitPrice: "$2.00",
    totalPrice: 240,
    purchaseDate: "Feb 10, 2025",
    deliveryDate: "Feb 15, 2025",
    status: "Paid",
  },
  {
    vendor: "Dairy Delight",
    poId: "PO12346",
    product: "Milk (1L)",
    quantity: 200,
    unitPrice: "$0.80",
    totalPrice: 160,
    purchaseDate: "Jan 05, 2025",
    deliveryDate: "Jan 11, 2025",
    status: "Unpaid",
  },
];

export default function GroupedTable() {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: (row) =>
      data.filter((d) => d.vendor === row.vendor && d.poId !== row.poId),
  });

  return (
    <table border="1" cellPadding="6" style={{ borderCollapse: "collapse" }}>
      <thead>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((header) => (
              <th key={header.id}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <React.Fragment key={row.id}>
            <tr>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
            {row.getIsExpanded() &&
              row.getSubRows().map((subRow) => (
                <tr key={subRow.id}>
                  {subRow.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}