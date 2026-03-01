import Table from "../components/Table.jsx";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Breadcrumb from "../components/Breadcrumb.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";
import { productColumns, productData } from "../constants/mock.js";
import { renderers } from "../constants/config.js";
import { useTranslation } from "react-i18next";

const Products = () => {
  const { t } = useTranslation();

  const tableConfig = {
    addButton: {
      show: true,
      label: t("addProduct"),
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
      label: t("columnManager"),
    },
    filters: {
      enabled: true,
      label: t("filters"),
      onClick: () => console.log("Filters Clicked"),
    },
    export: {
      enabled: true,
      options: [
        { label: t("exportCsv"), value: "csv" },
        { label: t("exportExcel"), value: "excel" },
      ],
      onExport: (type, data) => {
        if (type === "csv") exportToCSV(data);
        else if (type === "excel") exportToExcel(data);
      },
    },
    actions: {},
  };

  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // const fetchProducts = async () => {
    //   try {
    //     const res = await api.get("/products", {
    //       headers: { Authorization: `Bearer ${token}` },
    //     });
    //     setProducts(res.data);
    //   } catch (err) {
    //     console.error("Error fetching products:", err);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    //
    // fetchProducts();
    setProducts(productData);
  }, []);

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setOpenDialog(true);
  };

  const confirmDelete = () => {
    // await api.delete(`/products/${selectedRow.id}`);
    console.log("Deleted row:", selectedRow?.id);
    setOpenDialog(false);
    setSelectedRow(null);
  };

  const cancelDelete = () => {
    setOpenDialog(false);
    setSelectedRow(null);
  };

  tableConfig.actions = {
    enabled: true,
    buttons: [
      {
        icon: <EditIcon className="icon-size" />,
        label: t("edit"),
        onClick: (row) => navigate("/products/add", { state: { row } }),
      },
      {
        icon: <DeleteIcon className="icon-size" />,
        label: t("delete"),
        onClick: (row) => handleDeleteClick(row),
      },
    ],
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(products.length / pageSize);
  const from = (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, products.length);

  const pageInfo = {
    page: currentPage,
    totalPages,
    from,
    to,
    total: products.length,
  };

  tableConfig.pagination = {
    serverSide: false,
    pageSize,
    page: currentPage,
    onPageChange: (page) => setCurrentPage(page),
  };

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  return (
    <div>
      <Breadcrumb items={[{ label: t("productList") }]} />

      <Table
        columns={productColumns}
        data={products.slice(from - 1, to)}
        renderers={renderers}
        onLinkClick={(row, field) => console.log("Link Click:", row, field)}
        config={tableConfig}
        pageInfo={pageInfo}
      />

      <ConfirmDialog
        open={openDialog}
        content={t("confirmDeleteProduct")}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default Products;
