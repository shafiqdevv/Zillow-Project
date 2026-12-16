import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import { Map, List, ArrowUpDown } from "lucide-react";

import { getProperties } from "../services/propertyService";

import MapSection from "../Component/FindAll/MapSection";
import OptionSections from "../Component/FindAll/optionSections/OptionSections";
import RightSection from "../Component/FindAll/RightSection/RightSection";

function FindRentals() {
  const location = useLocation();

  const [activeType, setActiveType] = useState(location.state?.type || "rent");

  const [showMap, setShowMap] = useState(false);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Store selected filters
  const [priceFilters, setPriceFilters] = useState({});
  const [bedsBathFilters, setBedsBathFilters] = useState({});
  const [propertyTypeFilters, setPropertyTypeFilters] = useState({});

  // Receive selected prices from PriceCategory
  function handlePriceApply(filters) {
    setPriceFilters(filters);
  }
  // Receive selected bed & bath from bedBaths
  function handleBedsBathApply(filters) {
    setBedsBathFilters(filters);
  }
  // Receive selected...
  function handlePropertyTypeApply(filters) {
    setPropertyTypeFilters(filters);
  }

  // Handle Buy / Rent / Sold changes
  function handleTypeChange(type) {
    setActiveType(type);
    setPriceFilters({});
  }

  useEffect(
    function () {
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
            ...bedsBathFilters,
            ...propertyTypeFilters,
          };

          const data = await getProperties(filters);

          setProperties(data);
        } catch (error) {
          // console.error("Error fetching properties:", error);
          // setError("Failed to load properties.");
        } finally {
          setLoading(false);
        }
      }

      fetchProperties();
    },
    [activeType, priceFilters, bedsBathFilters, propertyTypeFilters],
  );

  return (
    <div className="flex h-full min-h-0 flex-col px-1">
      <OptionSections
        activeType={activeType}
        onTypeChange={handleTypeChange}
        onPriceApply={handlePriceApply}
        onBedsBathApply={handleBedsBathApply}
        onPropertyTypeApply={handlePropertyTypeApply}
      />

      {/* Mobile & Tablet Map / List Controls */}
      <div className="flex shrink-0 justify-center lg:hidden">
        <div className="fixed bottom-17 z-10 flex items-center overflow-hidden rounded-full border border-gray-300 bg-white shadow-sm">
          <button
            onClick={function () {
              setShowMap(!showMap);
            }}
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

          {!showMap && (
            <>
              <div className="h-6 w-px bg-gray-700" />

              <button className="flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-100">
                <ArrowUpDown size={18} />
                Sort
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[55fr_45fr]">
        {/* Map */}
        <div className={`${showMap ? "flex" : "hidden"} min-h-0 lg:flex`}>
          <MapSection properties={properties} />
        </div>

        {/* Listings */}
        <div
          className={`${showMap ? "hidden" : "flex"} min-h-0 flex-col lg:flex`}
        >
          {loading ? (
            <p className="p-5 text-center">Loading properties...</p>
          ) : error ? (
            <p className="p-5 text-center text-red-600">{error}</p>
          ) : (
            <RightSection results={properties} activeType={activeType} />
          )}
        </div>
      </main>
    </div>
  );
}

export default FindRentals;
