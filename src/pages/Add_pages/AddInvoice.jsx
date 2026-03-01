import DynamicForm from "../../components/DynamicForm.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { invoiceFields } from "../../constants/mock.js";

export default function AddInvoice() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row;
  const pageTitle = isEdit ? "Edit Invoice" : "Add Invoice";

  const handleSubmit = async (data) => {
    try {
      // if (isEdit) {
      //   await api.put(`/invoices/${initialData.id}`, data);
      // } else {
      //   await api.post("/invoices", data);
      // }
      console.log("Mock submit invoice:", data);
      navigate("/invoice");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Invoice" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={invoiceFields}
        initialValues={initialData}
        onSubmit={handleSubmit}
        onDiscard={() => {
          navigate("/invoices");
        }}
      />
    </div>
  );
}
