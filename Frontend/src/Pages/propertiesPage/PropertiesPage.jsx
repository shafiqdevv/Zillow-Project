
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import { Map, List } from "lucide-react";

import { getProperties } from "../../services/propertyService";

import PropertyMap from "../../components/common/PropertyMap";
import PropertyFilterBar from "./components/filters/PropertyFilterBar";
import PropertyResults from "./components/results/PropertyResults";

function PropertiesPage() {
  const location = useLocation();

  const [activeType, setActiveType] = useState(
    location.state?.type || "rent"
  );

  const [showMap, setShowMap] = useState(false);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [priceFilters, setPriceFilters] = useState({});
  const [roomsFilters, setRoomsFilters] = useState({});
  const [propertyTypeFilters, setPropertyTypeFilters] = useState({});

  function handleTypeChange(type) {
    setActiveType(type);

    setPriceFilters({});
    setRoomsFilters({});
    setPropertyTypeFilters({});
  }

  function handlePriceApply(filters) {
    setPriceFilters(filters);
  }

  function handleRoomsApply(filters) {
    setRoomsFilters(filters);
  }

  function handlePropertyTypeApply(filters) {
    setPropertyTypeFilters(filters);
  }

  useEffect(() => {
    async function fetchProperties() {
      try {
        setLoading(true);
        setError("");

        const statusMap = {
          buy: "for_sale",
          rent: "for_rent",
          sold: "sold",
        };

        const filters = {
          status: statusMap[activeType],
          ...priceFilters,
          ...roomsFilters,
          ...propertyTypeFilters,
        };

        const data = await getProperties(filters);

        setProperties(data);
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Failed to load properties.");
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, [
    activeType,
    priceFilters,
    roomsFilters,
    propertyTypeFilters,
  ]);

  return (
    <div className="flex h-full min-h-0 flex-col px-1">
      <PropertyFilterBar
        activeType={activeType}
        onTypeChange={handleTypeChange}
        onPriceApply={handlePriceApply}
        onRoomsApply={handleRoomsApply}
        onPropertyTypeApply={handlePropertyTypeApply}
      />

      {/* Mobile Map / List Controls */}
      <div className="flex shrink-0 justify-center lg:hidden">
        <div className="fixed bottom-17 z-10 flex items-center overflow-hidden rounded-full border border-gray-300 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setShowMap((prev) => !prev)}
            className="flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
          >
            {showMap ? (
              <>
                <List size={18} />
                List
              </>
            ) : (
              <>
                <Map size={18} />
                Map
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[55fr_45fr]">
        {/* Map */}
        <div className={`${showMap ? "flex" : "hidden"} min-h-0 lg:flex`}>
          <PropertyMap properties={properties} />
        </div>

        {/* Property Results */}
        <div
          className={`${
            showMap ? "hidden" : "flex"
          } min-h-0 flex-col lg:flex`}
        >
          {loading ? (
            <p className="p-5 text-center">
              Loading properties...
            </p>
          ) : error ? (
            <p className="p-5 text-center text-red-600">
              {error}
            </p>
          ) : (
            <PropertyResults
              results={properties}
              activeType={activeType}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default PropertiesPage;
