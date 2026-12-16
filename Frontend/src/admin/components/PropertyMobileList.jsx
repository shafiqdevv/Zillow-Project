
import { MapPin, BedDouble, Bath, Square } from "lucide-react";
import PropertyActions from "./PropertyActions";

function PropertyMobileList({ properties, onDelete }) {
  return (
    <div className="md:hidden divide-y divide-gray-100">
      {properties.map((property) => (
        <div key={property.id} className="p-4 space-y-3">

          {/* Property Information */}
          <div className="flex gap-3">
            <img
              src={property.images?.[0]?.image || property.image}
              alt={property.title || "Property"}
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

          {/* Property Details */}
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
                ${Number(property.price).toLocaleString()}
              </p>

              {property.status === "For Rent" && (
                <span className="text-xs text-gray-400">
                  /month
                </span>
              )}
            </div>

            <PropertyActions
              property={property}
              onDelete={onDelete}
              variant="mobile"
            />
          </div>

        </div>
      ))}

      {properties.length === 0 && (
        <p className="text-center py-10 text-gray-500">
          No properties found.
        </p>
      )}
    </div>
  );
}

export default PropertyMobileList;
