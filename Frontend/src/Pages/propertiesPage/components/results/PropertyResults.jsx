
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import useClickOutside from "../../../../Hooks/useClickOutside";
import PropertyList from "./PropertyList";

const sortOptions = [
  "Homes for You",
  "Price (Low to High)",
  "Price (High to Low)",
  "Newest",
];

function PropertyResults({ results = [], activeType = "rent" }) {
  const [sortBy, setSortBy] = useState("Homes for You");
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  useEffect(() => {
    setSortBy("Homes for You");
    setIsOpen(false);
  }, [activeType]);

  const sortedResults = useMemo(() => {
    const properties = [...results];

    switch (sortBy) {
      case "Price (Low to High)":
        return properties.sort(
          (a, b) => Number(a.price) - Number(b.price)
        );

      case "Price (High to Low)":
        return properties.sort(
          (a, b) => Number(b.price) - Number(a.price)
        );

      case "Newest":
        return properties.sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        );

      default:
        return properties;
    }
  }, [results, sortBy]);

  const pageTitles = {
    buy: "Homes for Sale",
    rent: "Rental Listings",
    sold: "Recently Sold Homes",
  };

  const itemLabel = activeType === "rent" ? "rentals" : "homes";

  return (
    <div className="z-10 flex h-full min-h-0 w-full flex-col overflow-hidden">
      <header className="z-10 flex shrink-0 items-center justify-between gap-4 border-b border-gray-200">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {pageTitles[activeType] || "Properties"}
          </h1>

          <p className="mt-1 text-sm font-medium text-gray-600">
            {results.length} {itemLabel} found
          </p>
        </div>

        <div ref={dropdownRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`flex h-10 min-w-50 items-center justify-center gap-2 rounded-xl border-2 font-semibold transition-all ${
              isOpen
                ? "border-[#0059FF] bg-blue-50"
                : "border-gray-400 bg-white hover:border-gray-600"
            }`}
          >
            <span>Sort: {sortBy}</span>
            <ChevronDown size={18} />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-14 z-20 max-h-80 w-50 overflow-y-auto rounded-xl border border-gray-200 bg-white py-2 shadow-xl">
              {sortOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => {
                    setSortBy(option);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-100 ${
                    sortBy === option
                      ? "bg-blue-50 font-bold text-blue-700"
                      : "text-gray-800"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto py-5">
        <PropertyList results={sortedResults} />
      </div>
    </div>
  );
}

export default PropertyResults;
