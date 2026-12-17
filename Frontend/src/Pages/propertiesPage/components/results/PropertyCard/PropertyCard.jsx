import PropertyCardImage from "./PropertyCardImage";

function PropertyCard({
  // Property fields from Django
  price,
  discount,
  address,
  zip_code,
  bedrooms,
  bathrooms,
  area,
  garage_spaces,
  has_swimming_pool,
  property_type,
  status,
  created_at,

  // Related PropertyImage objects
  images = [],
}) {
  function formatPrice(value) {
    if (value == null || value === "") return "";

    return `$${Number(value).toLocaleString("en-US")}`;
  }

  return (
    <div className="group w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Property Image */}
      <PropertyCardImage
        images={images}
        property_type={property_type}
        status={status}
      />

      {/* Property Information */}
      <div className="p-4">

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2">
          <strong className="text-[22px] font-extrabold tracking-tight text-gray-950">
            {formatPrice(price)}
          </strong>
        </div>

        {/* Discount */}
        {discount > 0 && (
          <p className="mt-1 text-xs font-semibold text-green-700">
            {discount}% discount
          </p>
        )}

        {/* Address */}
        <div className="mt-2 truncate text-sm font-medium text-gray-600">
          {[address, zip_code].filter(Boolean).join(", ")}
        </div>

        {/* Property Features */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
            {bedrooms} bd
          </span>

          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
            {bathrooms} ba
          </span>

          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
            {Number(area).toLocaleString("en-US")} sqft
          </span>
        </div>

        {/* Additional Backend Features */}
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
          {garage_spaces > 0 && (
            <span>{garage_spaces} Garage Spaces</span>
          )}

          {has_swimming_pool && (
            <span>Swimming Pool</span>
          )}
        </div>

        {/* Listed Date */}
        {created_at && (
          <p className="mt-3 text-xs text-gray-400">
            Listed {new Date(created_at).toLocaleDateString()}
          </p>
        )}

      </div>
    </div>
  );
}

export default PropertyCard;