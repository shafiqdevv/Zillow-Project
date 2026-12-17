
import { useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Building2,
  House,
  Building,
  LandPlot,
} from "lucide-react";

import useClickOutside from "../../../../Hooks/useClickOutside";

function PropertyTypeFilter({ onApply }) {
  const [isOpen, setIsOpen] = useState(false);
  const [propertyType, setPropertyType] = useState("");

  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  const propertyTypes = [
    { label: "Any", value: "", icon: Building2 },
    { label: "House", value: "house", icon: House },
    { label: "Apartment", value: "apartment", icon: Building },
    { label: "Condo", value: "condo", icon: Building },
    { label: "Townhouse", value: "townhouse", icon: House },
    { label: "Land", value: "land", icon: LandPlot },
  ];

  function handleApply() {
    onApply?.({ property_type: propertyType });
    setIsOpen(false);
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex h-10 min-w-40 items-center justify-center gap-2 rounded-xl border-2 font-semibold ${
          isOpen
            ? "border-[#0054E8] bg-blue-50"
            : "border-gray-400 bg-white hover:border-gray-600"
        }`}
      >
        Property type
        {isOpen ? (
          <ChevronUp size={22} />
        ) : (
          <ChevronDown size={22} />
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-11 z-50 w-[300px] overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="bg-[#dedee2] px-3 py-3">
            <h3 className="text-sm font-bold text-gray-600">
              Property type
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 p-3">
            {propertyTypes.map((type) => {
              const Icon = type.icon;

              return (
                <button
                  key={type.value || "any"}
                  type="button"
                  onClick={() => setPropertyType(type.value)}
                  className={`flex h-16 flex-col items-center justify-center gap-1 rounded-xl border transition ${
                    propertyType === type.value
                      ? "border-2 border-blue-600 bg-blue-50"
                      : "border-gray-400 hover:bg-gray-100"
                  }`}
                >
                  <Icon size={22} />
                  <span className="text-xs font-semibold">
                    {type.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={handleApply}
              className="h-11 w-full rounded-xl bg-blue-700 text-sm font-bold text-white hover:bg-blue-800"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PropertyTypeFilter;
