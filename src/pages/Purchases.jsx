import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import GroupedTable from "../components/GroupedTable.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { purchaseColumns, purchaseData } from "../constants/mock.js";

const Purchases = () => {
  const [purchases] = useState(purchaseData);

  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setOpenDialog(true);
  };

  const confirmDelete = () => {
    console.log("Deleted row:", selectedRow);
    setOpenDialog(false);
    setSelectedRow(null);
  };

  const cancelDelete = () => {
    setOpenDialog(false);
    setSelectedRow(null);
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Purchase List" },
        ]}
      />
      <GroupedTable
        data={purchases}
        columns={purchaseColumns}
        groupByKey="vendor"
        childrenKey="orders"
        config={{
          addButton: {
            show: true,
            label: "Add",
            route: "/products/add",
          },
          globalFilter: {
            enabled: true,
            serverSide: false,
            onSearch: (value) => {
              console.log("Server Search Triggered:", value);
            },
          },
          columnManager: {
            enabled: true,
            exclude: ["action"],
          },
          filters: {
            enabled: true,
            onClick: () => console.log("Filters Clicked"),
          },
          export: {
            enabled: true,
            options: [
              { label: "Export as CSV", value: "csv" },
              { label: "Export as Excel", value: "excel" },
            ],
            onExport: (type, data) => {
              if (type === "csv") {
                exportToCSV(data);
              } else if (type === "excel") {
                exportToExcel(data);
              }
            },
          },
          actions: {
            enabled: true,
            buttons: [
              {
                icon: <EditIcon className="icon-size" />,
                label: "Edit",
                onClick: (row) => {
                  navigate("/purchases/add", { state: { row } });
                },
              },
              {
                icon: <DeleteIcon className="icon-size" />,
                label: "Delete",
                onClick: (row) => handleDeleteClick(row),
              },
            ],
          },
          pagination: {
            serverSide: false,
            pageSize: 13,
          },
        }}
        pageInfo={{
          page: 1,
          totalPages: 1,
          total: 3,
          from: 1,
          to: 3,
        }}
        onPageChange={(page) => console.log("Change Page", page)}
      />
      <ConfirmDialog
        open={openDialog}
        content="Do you want to delete this purchase?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default Purchases;
