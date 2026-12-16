
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import PropertyForm from "../components/PropertyForm";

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
  const [error, setError] = useState("");

  // Fetch existing property
  useEffect(function () {
    async function fetchProperty() {
      try {
        setLoading(true);
        setError("");

        const data = await getProperty(id);
        setProperty(data);

      } catch (error) {
        console.error("Error fetching property:", error);
        setError("Failed to load property.");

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
      setError("");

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

      setError(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : "Failed to update property. Please try again."
      );

    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-gray-500">Loading property...</p>;
  }

  if (error && !property) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!property) {
    return <p className="text-gray-500">Property not found.</p>;
  }

  return (
    <div>
      {/* Page Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Property
        </h1>

        <p className="mt-1 text-gray-500">
          Update property information
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Property Form */}
      <PropertyForm
        initialData={property}
        onSubmit={handleSubmit}
        submitText={saving ? "Updating..." : "Update Property"}
      />
    </div>
  );
}

export default EditProperty;
