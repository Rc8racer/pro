import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { roleFields } from "../../constants/mock.js";
import DynamicForm from "../../components/DynamicForm.jsx";

export default function AddRole() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row;
  const pageTitle = isEdit ? "Edit Role" : "Add Role";

  const handleSubmit = async (data) => {
    try {
      // if (isEdit) {
      //   await api.put(`/roles/${initialData.id}`, data);
      // } else {
      //   await api.post("/roles", data);
      // }
      console.log("Mock submit role:", data);
      navigate("/roles");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Role" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={roleFields}
        initialValues={initialData}
        onSubmit={handleSubmit}
        onDiscard={() => {
          navigate("/roles");
        }}
      />
    </div>
  );
}
