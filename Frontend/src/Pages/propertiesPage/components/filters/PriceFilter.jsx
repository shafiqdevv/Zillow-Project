
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import useClickOutside from "../../../../Hooks/useClickOutside";

function PriceFilter({ activeType, onApply }) {
  const maxLimit = activeType === "rent" ? 10000 : 1000000;

  const [isOpen, setIsOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  useEffect(() => {
    setMinPrice("");
    setMaxPrice("");
  }, [activeType]);

  function handleApply() {
    onApply?.({
      min_price: minPrice === "" ? "" : Number(minPrice),
      max_price: maxPrice === "" ? "" : Number(maxPrice),
    });

    setIsOpen(false);
  }

  function handleReset() {
    setMinPrice("");
    setMaxPrice("");
  }

  return (
    <div ref={dropdownRef} className="relative w-fit">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex h-10 min-w-30 items-center justify-center gap-2 rounded-xl border-2 font-semibold ${
          isOpen
            ? "border-[#0054E8] bg-blue-50"
            : "border-gray-400 bg-white hover:border-gray-600"
        }`}
      >
        Price

        {isOpen ? (
          <ChevronUp size={22} strokeWidth={2.5} />
        ) : (
          <ChevronDown size={22} strokeWidth={2.5} />
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[300px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="bg-[#E0E0E4] px-3 py-2.5">
            <p className="text-xs font-bold text-[#555968]">
              Price Range
            </p>
          </div>

          <div className="space-y-4 px-3 py-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Min Price ($)
              </label>

              <input
                type="number"
                min="0"
                max={maxLimit}
                placeholder="No minimum"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                className="h-10 w-full rounded-lg border border-gray-400 px-3 text-sm outline-none focus:border-[#0054E8]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Max Price ($)
              </label>

              <input
                type="number"
                min="0"
                max={maxLimit}
                placeholder="No maximum"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                className="h-10 w-full rounded-lg border border-gray-400 px-3 text-sm outline-none focus:border-[#0054E8]"
              />
            </div>

            <p className="text-xs text-gray-500">
              Maximum limit: ${maxLimit.toLocaleString("en-US")}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="h-10 rounded-lg border border-gray-300 px-4 text-sm font-bold text-gray-700 hover:bg-gray-100"
              >
                Reset
              </button>

              <button
                type="button"
                onClick={handleApply}
                className="h-10 flex-1 rounded-lg bg-[#004FE8] text-sm font-bold text-white hover:bg-[#003FC0]"
              >
                Apply Price
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PriceFilter;
