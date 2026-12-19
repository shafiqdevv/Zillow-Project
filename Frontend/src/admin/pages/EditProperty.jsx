
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import PropertyForm from "../components/PropertyForm/PropertyForm";
import Notification from "../components/Notification";

import {
  getProperty,
  updateProperty,
} from "../../services/propertyService";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  // Fetch existing property
  useEffect(function () {
    async function fetchProperty() {
      try {
        setLoading(true);

        const data = await getProperty(id);
        setProperty(data);

      } catch (error) {
        console.error("Error fetching property:", error);

        setNotification({
          type: "error",
          title: "Loading failed!",
          message: "Failed to load property.",
        });

      } finally {
        setLoading(false);
      }
    }

    fetchProperty();
  }, [id]);

  // Update property
  async function handleSubmit(formData) {
    try {
      setSaving(true);
      setNotification(null);

      await updateProperty(id, formData);

      navigate("/admin/properties", {
        state: {
          notification: {
            type: "success",
            title: "Property updated!",
            message: "Your property was successfully updated.",
          },
        },
      });

    } catch (error) {
      console.error("Error updating property:", error);

      setNotification({
        type: "error",
        title: "Update failed!",
        message: error.response?.data
          ? JSON.stringify(error.response.data)
          : "Failed to update property. Please try again.",
      });

    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-gray-500">Loading property...</p>;
  }

  if (!property) {
    return (
      <div>
        <p className="text-gray-500">Property not found.</p>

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
        submitText={saving ? "Updating..." : "Update Property"}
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

export default EditProperty;
