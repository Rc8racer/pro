import DynamicForm from "../../components/DynamicForm.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { stockFields } from "../../constants/mock.js";

export default function AddStock() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row;
  const pageTitle = isEdit ? "Edit Stock" : "Add Stock";

  const handleSubmit = async (data) => {
    try {
      // if (isEdit) {
      //   await api.put(`/stocks/${initialData.stockId}`, data);
      // } else {
      //   await api.post("/stocks", data);
      // }
      console.log("Mock submit stock:", data);
      navigate("/stock");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Stock" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={stockFields}
        initialValues={initialData}
        onSubmit={handleSubmit}
        isEdit={isEdit}
        onDiscard={() => {
          navigate("/stock");
        }}
      />
    </div>
  );
}
