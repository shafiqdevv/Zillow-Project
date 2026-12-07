import { MapPin, BedDouble, Bath, Square } from "lucide-react";
import PropertyActions from "./PropertyActions";

function PropertyTable({ properties, onDelete }) {
  return (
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
          {properties.map((property) => (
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
                <PropertyActions propertyId={property.id} onDelete={onDelete} />
              </td>
            </tr>
          ))}

          {properties.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-10 text-gray-500">
                No properties found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PropertyTable;