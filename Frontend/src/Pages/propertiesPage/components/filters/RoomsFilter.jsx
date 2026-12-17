
import { useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import useClickOutside from "../../../../Hooks/useClickOutside";

function RoomsFilter({ onApply }) {
  const [isOpen, setIsOpen] = useState(false);
  const [bedrooms, setBedrooms] = useState("Any");
  const [bathrooms, setBathrooms] = useState("Any");
  const [exactMatch, setExactMatch] = useState(false);

  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  const bedroomOptions = ["Any", "1+", "2+", "3+", "4+", "5+"];
  const bathroomOptions = ["Any", "1+", "1.5+", "2+", "3+", "4+"];

  function renderOptions(options, selected, onSelect) {
    return (
      <div className="grid grid-cols-6 overflow-hidden rounded-lg border border-gray-300">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={`h-9 border-r border-gray-300 text-xs font-semibold last:border-r-0 ${
              selected === option
                ? "border-2 border-blue-600 bg-blue-50 text-gray-900"
                : "bg-white text-gray-800 hover:bg-gray-100"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    );
  }

  function handleApply() {
    onApply?.({
      bedrooms: bedrooms === "Any" ? "" : parseFloat(bedrooms),
      bathrooms: bathrooms === "Any" ? "" : parseFloat(bathrooms),
      exact_match: exactMatch,
    });

    setIsOpen(false);
  }

  return (
    <div ref={dropdownRef} className="relative max-w-[calc(100vw-14px)]">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex h-10 min-w-40 items-center justify-center gap-2 rounded-xl border-2 font-semibold ${
          isOpen
            ? "border-[#0054E8] bg-blue-50"
            : "border-gray-400 bg-white hover:border-gray-600"
        }`}
      >
        Beds & baths

        {isOpen ? (
          <ChevronUp size={22} strokeWidth={2.5} />
        ) : (
          <ChevronDown size={22} strokeWidth={2.5} />
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-11 z-50 w-[300px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="bg-[#dedee2] px-3 py-2">
            <h3 className="text-sm font-bold text-gray-600">
              Number of Bedrooms
            </h3>
          </div>

          <div className="px-3 py-3">
            <h4 className="mb-2 text-sm font-semibold">Bedrooms</h4>

            {renderOptions(bedroomOptions, bedrooms, setBedrooms)}

            <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={exactMatch}
                onChange={(event) => setExactMatch(event.target.checked)}
                className="h-4 w-4 accent-blue-600"
              />
              Use exact match
            </label>
          </div>

          <div className="bg-[#dedee2] px-3 py-2">
            <h3 className="text-sm font-bold text-gray-600">
              Number of Bathrooms
            </h3>
          </div>

          <div className="px-3 pb-3 pt-3">
            <h4 className="mb-2 text-sm font-semibold">Bathrooms</h4>

            {renderOptions(bathroomOptions, bathrooms, setBathrooms)}

            <button
              type="button"
              onClick={handleApply}
              className="mt-3 h-10 w-full rounded-lg bg-blue-700 text-sm font-bold text-white hover:bg-blue-800"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoomsFilter;
