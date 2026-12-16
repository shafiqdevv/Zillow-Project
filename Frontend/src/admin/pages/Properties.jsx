
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import PropertyFilters from "../components/PropertyFilters";
import PropertyMobileList from "../components/PropertyMobileList";
import PropertyTable from "../components/PropertyTable";
import DeletePropertyModal from "../components/DeletePropertyModal";
import Notification from "../components/Notification";

import {
  getProperties,
  deleteProperty,
} from "../../services/propertyService";

function Properties() {
  const location = useLocation();
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [notification, setNotification] = useState(
    location.state?.notification || null
  );

  // Clear navigation state after receiving notification
  useEffect(() => {
    if (location.state?.notification) {
      navigate(location.pathname, {
        replace: true,
        state: {},
      });
    }
  }, [location, navigate]);

  // Fetch Properties
  useEffect(function () {
    fetchProperties();
  }, []);

  async function fetchProperties() {
    try {
      setLoading(true);
      setError("");

      const data = await getProperties();

      const propertyList = Array.isArray(data)
        ? data
        : data.results || [];

      const formattedProperties = propertyList.map(function (property) {
        const statusMap = {
          for_sale: "For Sale",
          for_rent: "For Rent",
          sold: "Sold",
          rented: "Rented",
        };

        return {
          ...property,
          location: `${property.address}, ${property.city || ""}`,
          status: statusMap[property.status] || property.status,
        };
      });

      setProperties(formattedProperties);

    } catch (error) {
      console.error("Error fetching properties:", error);
      setError("Failed to load properties.");
    } finally {
      setLoading(false);
    }
  }

  // Open Delete Modal
  function handleDelete(property) {
    setSelectedProperty(property);
  }

  // Confirm Property Deletion
  async function confirmDelete() {
    if (!selectedProperty || deleting) return;

    try {
      setDeleting(true);

      await deleteProperty(selectedProperty.id);

      setProperties(function (previousProperties) {
        return previousProperties.filter(function (property) {
          return property.id !== selectedProperty.id;
        });
      });

      setSelectedProperty(null);

      setNotification({
        type: "success",
        title: "Property deleted!",
        message: "The property was successfully deleted.",
      });

    } catch (error) {
      console.error("Error deleting property:", error);

      setNotification({
        type: "error",
        title: "Deletion failed!",
        message: "Failed to delete the property. Please try again.",
      });

    } finally {
      setDeleting(false);
    }
  }

  // Search and Filter Properties
  const filteredProperties = properties.filter(function (property) {
    const searchTerm = search.toLowerCase().trim();

    const title = (property.title || "").toLowerCase();
    const location = (property.location || "").toLowerCase();

    const propertyId = String(property.id).padStart(5, "0");

    const matchesSearch =
      title.includes(searchTerm) ||
      location.includes(searchTerm) ||
      propertyId.includes(searchTerm);

    const matchesFilter =
      filter === "All" || property.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Properties
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all your property listings.
          </p>
        </div>

        <Link
          to="/admin/add-property"
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
        >
          <Plus size={18} />
          Add Property
        </Link>
      </div>

      {/* Filters */}
      <PropertyFilters
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
      />

      {/* Properties Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        <div className="p-4 sm:p-5 border-b flex justify-between items-center">
          <h2 className="font-semibold text-gray-800">
            All Listings
          </h2>

          <span className="text-xs sm:text-sm text-gray-500">
            {filteredProperties.length} properties
          </span>
        </div>

        {loading ? (
          <p className="p-6 text-center text-gray-500">
            Loading properties...
          </p>
        ) : error ? (
          <p className="p-6 text-center text-red-600">
            {error}
          </p>
        ) : filteredProperties.length === 0 ? (
          <p className="p-6 text-center text-gray-500">
            No properties found.
          </p>
        ) : (
          <>
            <PropertyMobileList
              properties={filteredProperties}
              onDelete={handleDelete}
            />

            <PropertyTable
              properties={filteredProperties}
              onDelete={handleDelete}
            />
          </>
        )}

      </div>

      {/* Delete Confirmation Modal */}
      <DeletePropertyModal
        property={selectedProperty}
        onCancel={() => setSelectedProperty(null)}
        onConfirm={confirmDelete}
        deleting={deleting}
      />

      {/* Notification */}
      {notification && (
        <Notification
          {...notification}
          onClose={() => setNotification(null)}
        />
      )}

    </div>
  );
}

export default Properties;
