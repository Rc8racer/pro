import Table from "../components/Table.jsx";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { employeeColumns, employeeData } from "../constants/mock.js";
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
    route: "/employee/add",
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

const Employee = () => {
  const [employee, setEmployee] = useState([]);

  useEffect(() => {
    // const fetchProducts = async () => {
    //   try {
    //     const res = await api.get("/employees", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });
    //     setEmployee(res.data);
    //   } catch (err) {
    //     console.error("Error fetching employee:", err);
    //   } finally {
    //     // setLoading(false);
    //   }
    // };
    //
    // fetchProducts();
    setEmployee(employeeData);
  }, []);

  const navigate = useNavigate();
  tableConfig.actions = {
    enabled: true,
    buttons: [
      {
        icon: <RemoveRedEyeIcon className="icon-size" />,
        label: "View",
        onClick: (row) => {
          navigate("/employee/view", { state: { row } });
        },
      },
      {
        icon: <EditIcon className="icon-size" />,
        label: "Edit",
        onClick: (row) => {
          navigate("/employee/add", { state: { row } });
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
  const pageSize = 10;
  const totalPages = Math.ceil(employee.length / pageSize);
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, employee.length);
  const pageInfo = {
    page: currentPage,
    totalPages,
    from,
    to,
    total: employee.length,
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
          { label: "Employee List" },
        ]}
      />
      <Table
        columns={employeeColumns}
        data={employee.slice(from - 1, to)}
        renderers={renderers}
        onLinkClick={handleLinkClick}
        config={tableConfig}
        pageInfo={pageInfo}
      />
    </div>
  );
};

export default Employee;
