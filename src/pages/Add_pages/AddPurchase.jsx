import DynamicForm from "../../components/DynamicForm.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { purchaseFields } from "../../constants/mock.js";

export default function AddPurchase() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row; // 👈 check if row passed
  const pageTitle = isEdit ? "Edit Purchase" : "Add Purchase";
  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Purchase" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={purchaseFields}
        initialValues={initialData}
        onSubmit={(data) => {
          console.log("Form Data:", data);
          // 👉 Save API call can be done here
          navigate("/products"); // ✅ redirect back after save
        }}
        onDiscard={() => {
          navigate("/products"); // ✅ redirect back on discard
        }}
      />
    </div>
  );
}