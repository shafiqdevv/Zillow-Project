import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  MapPin,
  BedDouble,
  Bath,
  Square,
} from "lucide-react";

const initialProperties = [
  {
    id: 1,
    title: "Modern Family House",
    location: "Kabul, Afghanistan",
    price: 150000,
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Herat, Afghanistan",
    price: 85000,
    bedrooms: 2,
    bathrooms: 1,
    area: 120,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
  },
  {
    id: 3,
    title: "Beautiful Villa",
    location: "Mazar-i-Sharif, Afghanistan",
    price: 1200,
    bedrooms: 4,
    bathrooms: 3,
    area: 300,
    status: "For Rent",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
  },
];

function Properties() {
  const [properties, setProperties] = useState(initialProperties);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || property.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?",
    );

    if (confirmed) {
      setProperties((prev) => prev.filter((property) => property.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Properties</h1>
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

      {/* Search and Filter */}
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
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Properties</option>
          <option value="For Sale">For Sale</option>
          <option value="For Rent">For Rent</option>
        </select>
      </div>

      {/* Properties Table */}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b flex justify-between items-center">
          <h2 className="font-semibold text-gray-800">All Listings</h2>

          <span className="text-xs sm:text-sm text-gray-500">
            {filteredProperties.length} properties
          </span>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100">
          {filteredProperties.map((property) => (
            <div key={property.id} className="p-4 space-y-3">
              {/* Image and Title */}
              <div className="flex gap-3">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-24 h-24 rounded-lg object-cover shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                    {property.title}
                  </h3>

                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-2">
                    <MapPin size={13} className="shrink-0" />
                    <span className="truncate">{property.location}</span>
                  </p>

                  <span
                    className={`inline-block mt-2 text-xs font-medium px-2.5 py-1 rounded-full ${
                      property.status === "For Sale"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {property.status}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <BedDouble size={15} />
                  {property.bedrooms} Beds
                </span>

                <span className="flex items-center gap-1">
                  <Bath size={15} />
                  {property.bathrooms} Baths
                </span>

                <span className="flex items-center gap-1">
                  <Square size={15} />
                  {property.area} m²
                </span>
              </div>

              {/* Price and Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div>
                  <p className="font-bold text-gray-800">
                    ${property.price.toLocaleString()}
                  </p>

                  {property.status === "For Rent" && (
                    <span className="text-xs text-gray-400">/month</span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/admin/edit-property/${property.id}`}
                    className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100"
                    title="Edit property"
                  >
                    <Pencil size={17} />
                  </Link>

                  <button
                    onClick={() => handleDelete(property.id)}
                    className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
                    title="Delete property"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredProperties.length === 0 && (
            <p className="text-center py-10 text-gray-500">
              No properties found.
            </p>
          )}
        </div>

        {/* Tablet and Laptop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-5 py-4">Property</th>
                <th className="px-5 py-4">Details</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProperties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50">
                  <td className="px-1 lg:px-5 py-4">
                    <div className="flex items-center gap-3 min-w-64">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-16 h-14 rounded-lg object-cover"
                      />

                      <div>
                        <p className="font-medium text-gray-800">
                          {property.title}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          <MapPin size={13} />
                          {property.location}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-1 lg:px-5 py-4">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <BedDouble size={15} />
                        {property.bedrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath size={15} />
                        {property.bathrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Square size={15} />
                        {property.area} m²
                      </span>
                    </div>
                  </td>

                  <td className="px-1 lg:px-5 py-4 font-semibold text-gray-800">
                    ${property.price.toLocaleString()}
                    {property.status === "For Rent" && (
                      <span className="text-xs text-gray-400"> /month</span>
                    )}
                  </td>

                  <td className="px-1 lg:px-5 py-4">
                    <span
                      className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                        property.status === "For Sale"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {property.status}
                    </span>
                  </td>

                  <td className="px-1 lg:px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/edit-property/${property.id}`}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                        title="Edit property"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        onClick={() => handleDelete(property.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        title="Delete property"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProperties.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500">
                    No properties found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Properties;
