import { Search } from "lucide-react";

function PropertyFilters({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search properties..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <select
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Properties</option>
        <option value="For Sale">For Sale</option>
        <option value="For Rent">For Rent</option>
      </select>
    </div>
  );
}

export default PropertyFilters;