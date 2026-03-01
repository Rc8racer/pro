import Table from "../components/Table.jsx";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { roleColumns, roleData } from "../constants/mock.js";
import { renderers } from "../constants/config.js";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

const handleLinkClick = (rowData, field) => {
  console.log("Link Clicked:", field, rowData);
  // maybe navigate: navigate(`/invoice/${rowData.invoiceId}`)
};

const tableConfig = {
  pagination: {
    serverSide: false,
    pageSize: 13,
    onPageChange: (pageIndex, pageSize) => {
      console.log("Fetch API => Page:", pageIndex, "Size:", pageSize);
    },
  },
  addButton: {
    show: true,
    label: "Add",
    route: "/roles/add",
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
  actions: {},
};

const Roles = () => {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    // const fetchProducts = async () => {
    //   try {
    //     const res = await api.get("/roles", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });
    //     setRoles(res.data);
    //   } catch (err) {
    //     console.error("Error fetching roles:", err);
    //   } finally {
    //     // setLoading(false);
    //   }
    // };
    //
    // fetchProducts();
    setRoles(roleData);
  }, []);

  const navigate = useNavigate();
  tableConfig.actions = {
    enabled: true,
    buttons: [
      {
        icon: <RemoveRedEyeIcon className="icon-size" />,
        label: "View",
        onClick: (row) => console.log("View row:", row),
      },
      {
        icon: <EditIcon className="icon-size" />,
        label: "Edit",
        onClick: (row) => {
          navigate("/roles/add", { state: { row } });
        },
      },
      {
        icon: <DeleteIcon className="icon-size" />,
        label: "Delete",
        onClick: (row) => handleDeleteClick(row),
      },
    ],
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(roles.length / pageSize);
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, roles.length);
  const pageInfo = {
    page: currentPage,
    totalPages,
    from,
    to,
    total: roles.length,
  };

  tableConfig.pagination = {
    serverSide: false,
    pageSize,
    page: currentPage,
    onPageChange: (page) => setCurrentPage(page),
  };

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setOpenDialog(true);
  };

  const confirmDelete = () => {
    // await api.delete(`/roles/${selectedRow.id}`);
    console.log("Deleted row:", selectedRow?.id);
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
          { label: "Role List" },
        ]}
      />
      <Table
        columns={roleColumns}
        data={roles.slice(from - 1, to)}
        renderers={renderers}
        onLinkClick={handleLinkClick}
        config={tableConfig}
        pageInfo={pageInfo}
      />
      <ConfirmDialog
        open={openDialog}
        content="Do you want to delete this stock?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default Roles;
