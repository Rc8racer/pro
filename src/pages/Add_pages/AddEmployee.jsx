import { useNavigate, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { employeeFields } from "../../constants/mock.js";
import DynamicForm from "../../components/DynamicForm.jsx";

export default function AddEmployee() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row;
  const pageTitle = isEdit ? "Edit Employee" : "Add Employee";

  const handleSubmit = async (data) => {
    try {
      // if (isEdit) {
      //   await api.put(`/employees/${initialData.stockId}`, data);
      // } else {
      //   await api.post("/employees", data);
      // }
      console.log("Mock submit employee:", data);
      navigate("/employee");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Employee" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={employeeFields}
        initialValues={initialData}
        onSubmit={handleSubmit}
        isEdit={isEdit}
        onDiscard={() => {
          navigate("/employee");
        }}
      />
    </div>
  );
}
