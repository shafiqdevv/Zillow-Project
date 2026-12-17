
import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import {
  FaHeart,
  FaRegHeart,
  FaEllipsisH,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

function PropertyCard({
  // Django fields
  image,
  bedrooms,
  bathrooms,
  area,
  property_type,
  zip_code,
  status,

  // Main property fields
  price,
  address,
  city,
  description,
  created_at,

  // Optional frontend fields
  images,
  originalPrice,
  discount,
  amenities = [],
  availableDate,
  listedAgo,
  isNew,
  isFeatured,
  petPolicy,
  leaseDuration,
  offerLabel,
  onCheckAvailability,
}) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);

  // Support both single and multiple images
  const propertyImages = images?.length
  ? images.map(function (item) {
      return typeof item === "string" ? item : item.image;
    })
  : image
    ? [image]
    : [];

  const validImages = propertyImages.filter(function (imageUrl) {
    return (
      typeof imageUrl === "string" &&
      imageUrl.trim() !== "" &&
      !imageUrl.includes("/.jpg")
    );
  });

  // Format price
  function formatPrice(value) {
    if (value == null || value === "") return "";

    return `$${Number(value).toLocaleString("en-US")}`;
  }

  // Format property type
  function formatPropertyType(value) {
    if (!value) return "Property";

    return value
      .replaceAll("_", " ")
      .replace(/\b\w/g, function (letter) {
        return letter.toUpperCase();
      });
  }

  // Format property status
  function getStatusLabel(value) {
    const labels = {
      for_sale: "For Sale",
      for_rent: "For Rent",
      sold: "Sold",
      rented: "Rented",
    };

    return labels[value] || value;
  }

  const propertyType = formatPropertyType(property_type);
  const statusLabel = getStatusLabel(status);

  return (
    <div className="group w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Image Section */}
      <div className="group/image relative h-[210px] w-full overflow-hidden bg-gray-100">

        {validImages.length > 0 ? (
          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            pagination={{ clickable: true }}
            loop={validImages.length > 1}
            onSwiper={setSwiperInstance}
            className="result-swiper h-full w-full"
          >
            {validImages.map(function (imageUrl, index) {
              return (
                <SwiperSlide key={index}>
                  <img
                    src={imageUrl}
                    alt={`${propertyType} ${index + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/image:scale-105"
                    loading="lazy"
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-medium text-gray-400">
            No image available
          </div>
        )}

        {/* Previous Image Button */}
        {validImages.length > 1 && (
          <button
            type="button"
            onClick={function () {
              swiperInstance?.slidePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-800 opacity-0 shadow-md transition-all duration-300 hover:scale-110 hover:bg-white group-hover/image:opacity-100 focus-visible:opacity-100"
          >
            <FaChevronLeft size={14} />
          </button>
        )}

        {/* Next Image Button */}
        {validImages.length > 1 && (
          <button
            type="button"
            onClick={function () {
              swiperInstance?.slideNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-800 opacity-0 shadow-md transition-all duration-300 hover:scale-110 hover:bg-white group-hover/image:opacity-100 focus-visible:opacity-100"
          >
            <FaChevronRight size={14} />
          </button>
        )}

        {/* Top Badges */}
        <div className="z-1 absolute left-3 top-3 flex flex-wrap items-center gap-1.5">

          {property_type && (
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-800 shadow">
              {propertyType}
            </span>
          )}

          {status && (
            <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white shadow">
              {statusLabel}
            </span>
          )}

          {(offerLabel || isNew) && (
            <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white shadow">
              {offerLabel || "New Listing"}
            </span>
          )}

        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={function () {
            setIsFavorite(!isFavorite);
          }}
          aria-label="Toggle favorite"
          className="absolute right-3 top-3 z-1 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-black/50"
        >
          {isFavorite ? (
            <FaHeart size={23} className="text-red-500" />
          ) : (
            <FaRegHeart size={24} />
          )}
        </button>

        {/* Featured Badge */}
        {isFeatured && (
          <span className="absolute bottom-3 left-3 z-10 rounded-md bg-white/95 px-3 py-1 text-xs font-bold text-gray-800 shadow">
            Featured
          </span>
        )}

      </div>

      {/* Content Section */}
      <div className="p-4">

        {/* Price and More */}
        <div className="flex items-center justify-between gap-2">

          <div className="flex flex-wrap items-center gap-2">

            <strong className="text-[22px] font-extrabold tracking-tight text-gray-950">
              {formatPrice(price)}
            </strong>

            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(originalPrice)}
              </span>
            )}

          </div>

          <button
            type="button"
            onClick={function () {
              setShowMore(!showMore);
            }}
            aria-label="More property details"
            className="shrink-0 rounded-full p-2 text-blue-700 transition hover:bg-blue-50"
          >
            <FaEllipsisH size={19} />
          </button>

        </div>

        {/* Discount */}
        {discount > 0 && (
          <p className="mt-1 text-xs font-semibold text-green-700">
            {discount}% discount
          </p>
        )}

        {/* Address */}
        <div className="mt-2 truncate text-sm font-medium text-gray-600">
          {[address, city, zip_code].filter(Boolean).join(", ")}
        </div>

        {/* Property Features */}
        <div className="mt-3 flex flex-wrap gap-2">

          {bedrooms != null && (
            <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
              {bedrooms} bd
            </span>
          )}

          {bathrooms != null && (
            <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
              {bathrooms} ba
            </span>
          )}

          {area != null && (
            <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-800">
              {Number(area).toLocaleString("en-US")} sqft
            </span>
          )}

        </div>

        {/* Amenities */}
        {Array.isArray(amenities) && amenities.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 truncate text-xs text-gray-700">

            <span className="font-bold">
              {amenities[0]}
            </span>

            {amenities.length > 1 && (
              <>
                <span className="text-gray-400">•</span>
                <span>{amenities.length - 1} more amenities</span>
              </>
            )}

          </div>
        )}

        {/* Additional Details */}
        {showMore && (
          <div className="mt-3 space-y-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700">

            {description && (
              <p>
                <strong>Description:</strong> {description}
              </p>
            )}

            {availableDate && (
              <p>
                <strong>Available:</strong> {availableDate}
              </p>
            )}

            {listedAgo && (
              <p>
                <strong>Listed:</strong> {listedAgo}
              </p>
            )}

            {created_at && (
              <p>
                <strong>Created:</strong>{" "}
                {new Date(created_at).toLocaleDateString()}
              </p>
            )}

            {petPolicy && (
              <p>
                <strong>Pet Policy:</strong> {petPolicy}
              </p>
            )}

            {leaseDuration && (
              <p>
                <strong>Lease:</strong> {leaseDuration}
              </p>
            )}

          </div>
        )}

        {/* Availability */}
        <button
          type="button"
          onClick={function () {
            if (onCheckAvailability) {
              onCheckAvailability();
            }
          }}
          className="mt-4 w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white transition duration-200 hover:bg-blue-800 active:scale-[0.98]"
        >
          Check availability
        </button>

      </div>
    </div>
  );
}

export default PropertyCard;
