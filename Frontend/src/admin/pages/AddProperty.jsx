
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PropertyForm from "../components/PropertyForm/PropertyForm";
import Notification from "../components/Notification";

import { createProperty } from "../../services/propertyService";

function AddProperty() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  async function handleSubmit(formData) {
    try {
      setLoading(true);
      setNotification(null);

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

      setNotification({
        type: "error",
        title: "Creation failed!",
        message: error.response?.data
          ? JSON.stringify(error.response.data)
          : "Failed to create property. Please try again.",
      });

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

      <PropertyForm
        onSubmit={handleSubmit}
        submitText={loading ? "Saving..." : "Add Property"}
      />

      {notification && (
        <Notification
          type={notification.type}
          title={notification.title}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default AddProperty;
