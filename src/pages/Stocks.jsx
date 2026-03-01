import Table from "../components/Table.jsx";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { stockColumns, stockData } from "../constants/mock.js";
import { renderers } from "../constants/config.js";

const tableConfig = {
  addButton: {
    show: true,
    label: "Add",
    route: "/stock/add",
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

const handleLinkClick = (rowData, field) => {
  console.log("Link Clicked:", field, rowData);
  // maybe navigate: navigate(`/invoice/${rowData.invoiceId}`)
};

const Stocks = () => {
  const navigate = useNavigate();
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    // const fetchStocks = async () => {
    //   try {
    //     const res = await api.get("/stocks", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });
    //     setStocks(res.data);
    //   } catch (err) {
    //     console.error("Error fetching stocks:", err);
    //   } finally {
    //     // setLoading(false);
    //   }
    // };
    //
    // fetchStocks();
    setStocks(stockData);
  }, []);

  tableConfig.actions = {
    enabled: true,
    buttons: [
      {
        icon: <EditIcon className="icon-size" />,
        label: "Edit",
        onClick: (row) => {
          navigate("/stock/add", { state: { row } });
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
  const totalPages = Math.ceil(stocks.length / pageSize);
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, stocks.length);
  const pageInfo = {
    page: currentPage,
    totalPages,
    from,
    to,
    total: stocks.length,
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
    // await api.delete(`/stocks/${selectedRow.stockId}`);
    console.log("Deleted row:", selectedRow?.stockId);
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
          { label: "Stock List" },
        ]}
      />
      <Table
        columns={stockColumns}
        data={stocks.slice(from - 1, to)}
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

export default Stocks;
