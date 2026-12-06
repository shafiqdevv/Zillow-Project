
import { useNavigate, useParams } from "react-router-dom";
import PropertyForm from "../components/PropertyForm";
import { useState } from "react";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Temporary dummy data - later we will fetch from Django API
  const [property] = useState({
    title: "Modern Family House",
    location: "Kabul, Afghanistan",
    price: "150000",
    property_type: "For Sale",
    bedrooms: "4",
    bathrooms: "3",
    area: "1800",
    description: "A beautiful modern family house.",
    image: "",
  });

  const handleSubmit = (formData) => {
    console.log("Updated Property ID:", id);
    console.log("Updated Data:", formData);

    // Later we will connect this to Django API
    navigate("/admin/properties");
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Property
        </h1>
        <p className="mt-1 text-gray-500">
          Update property information
        </p>
      </div>

      <PropertyForm
        initialData={property}
        onSubmit={handleSubmit}
        submitText="Update Property"
      />
    </div>
  );
}

export default EditProperty;
