
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PropertyForm from "../components/PropertyForm";
import { createProperty } from "../../services/propertyService";

function AddProperty() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(formData) {
    try {
      setLoading(true);
      setError("");

      await createProperty(formData);

      navigate("/admin/properties", {
        state: {
          notification: {
            type: "success",
            title: "Property created!",
            message: "Your property was successfully added.",
          },
        },
      });

    } catch (error) {
      console.error("Error creating property:", error);

      setError(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : "Failed to create property. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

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

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <PropertyForm
        onSubmit={handleSubmit}
        submitText={loading ? "Saving..." : "Add Property"}
      />
    </div>
  );
}

export default AddProperty;
