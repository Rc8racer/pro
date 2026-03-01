import DynamicForm from "../../components/DynamicForm.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { productFields } from "../../constants/mock.js";

export default function AddProduct() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.row || {};
  const isEdit = !!location.state?.row;
  const pageTitle = isEdit ? "Edit Product" : "Add Product";

  const handleSubmit = async (data) => {
    try {
      // const endpoint = isEdit ? `/products/${initialData.id}` : "/products";
      // const method = isEdit ? api.put : api.post;
      // await method(endpoint, data, {
      //   headers: { "Content-Type": "multipart/form-data" },
      // });
      console.log("Mock submit product:", data);
      navigate("/products");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console for details.");
    }
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Product" },
          { label: pageTitle, active: true },
        ]}
      />
      <DynamicForm
        fields={productFields}
        initialValues={initialData}
        onSubmit={handleSubmit}
        isEdit={isEdit}
        onDiscard={() => {
          navigate("/products");
        }}
      />
    </div>
  );
}
