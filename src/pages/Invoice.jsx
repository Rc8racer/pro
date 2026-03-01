import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { invoiceChip, invoiceColumns, invoiceData } from "../constants/mock.js";
import { renderers } from "../constants/config.js";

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
    route: "/invoices/add",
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

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    // const fetchProducts = async () => {
    //   try {
    //     const res = await api.get("/invoices", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });
    //     setInvoices(res.data);
    //   } catch (err) {
    //     console.error("Error fetching invoices:", err);
    //   } finally {
    //     // setLoading(false);
    //   }
    // };
    //
    // fetchProducts();
    setInvoices(invoiceData);
  }, []);

  const navigate = useNavigate();
  tableConfig.actions = {
    enabled: true,
    buttons: [
      {
        icon: <FileDownloadOutlinedIcon className="icon-size" />,
        label: "View",
        onClick: (row) => console.log("View row:", row),
      },
      {
        icon: <EditIcon className="icon-size" />,
        label: "Edit",
        onClick: (row) => {
          navigate("/invoices/add", { state: { row } });
        },
      },
      {
        icon: <DeleteIcon className="icon-size" />,
        label: "Delete",
        onClick: (row) => console.log("Delete row:", row),
      },
    ],
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;
  const totalPages = Math.ceil(invoices.length / pageSize);
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, invoices.length);
  const pageInfo = {
    page: currentPage,
    totalPages,
    from,
    to,
    total: invoices.length,
  };

  tableConfig.pagination = {
    serverSide: false,
    pageSize,
    page: currentPage,
    onPageChange: (page) => setCurrentPage(page),
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Invoice List" },
        ]}
      />
      <div className="flex flex-wrap gap-4 mb-6">
        {invoiceChip.map((s, idx) => (
          <div key={idx} className="flex-1 min-w-[220px]">
            <Card {...s} />
          </div>
        ))}
      </div>
      <Table
        columns={invoiceColumns}
        data={invoices.slice(from - 1, to)}
        renderers={renderers}
        onLinkClick={handleLinkClick}
        config={tableConfig}
        pageInfo={pageInfo}
      />
    </div>
  );
};

export default Invoice;
