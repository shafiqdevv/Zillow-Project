
import { useNavigate } from "react-router-dom";
import PropertyForm from "../components/PropertyForm";

function AddProperty() {
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    console.log("New Property:", formData);

    // بعداً به Django API وصل می‌کنیم
    navigate("/admin/properties");
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Add New Property
        </h1>
        <p className="text-gray-500 mt-1">
          Create a new property listing
        </p>
      </div>

      <PropertyForm
        onSubmit={handleSubmit}
        submitText="Add Property"
      />
    </div>
  );
}

export default AddProperty;
