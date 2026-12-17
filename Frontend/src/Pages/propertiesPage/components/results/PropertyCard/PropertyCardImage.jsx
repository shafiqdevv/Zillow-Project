import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import {
  FaHeart,
  FaRegHeart,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

function PropertyCardImage({ images = [], property_type, status }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const validImages = images
    .map((item) => (typeof item === "string" ? item : item?.image))
    .filter(
      (imageUrl) =>
        typeof imageUrl === "string" &&
        imageUrl.trim() !== "" &&
        !imageUrl.includes("/.jpg")
    );

  function formatLabel(value) {
    if (!value) return "";

    return value
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  const statusLabels = {
    for_sale: "For Sale",
    for_rent: "For Rent",
    sold: "Sold",
    rented: "Rented",
  };

  return (
    <div className="group/image relative h-[210px] w-full overflow-hidden bg-gray-100">

      {/* Image Slider */}
      {validImages.length > 0 ? (
        <Swiper
          modules={[Pagination]}
          slidesPerView={1}
          pagination={{ clickable: true }}
          loop={validImages.length > 1}
          onSwiper={setSwiperInstance}
          className="result-swiper h-full w-full"
        >
          {validImages.map((imageUrl, index) => (
            <SwiperSlide key={index}>
              <img
                src={imageUrl}
                alt={`${formatLabel(property_type)} ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover/image:scale-105"
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="flex h-full items-center justify-center text-sm font-medium text-gray-400">
          No image available
        </div>
      )}

      {/* Previous Button */}
      {validImages.length > 1 && (
        <button
          type="button"
          onClick={() => swiperInstance?.slidePrev()}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-800 opacity-0 shadow-md transition-all duration-300 hover:scale-110 hover:bg-white group-hover/image:opacity-100 focus-visible:opacity-100"
        >
          <FaChevronLeft size={14} />
        </button>
      )}

      {/* Next Button */}
      {validImages.length > 1 && (
        <button
          type="button"
          onClick={() => swiperInstance?.slideNext()}
          aria-label="Next image"
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-800 opacity-0 shadow-md transition-all duration-300 hover:scale-110 hover:bg-white group-hover/image:opacity-100 focus-visible:opacity-100"
        >
          <FaChevronRight size={14} />
        </button>
      )}

      {/* Property Badges */}
      <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
        {property_type && (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-800 shadow">
            {formatLabel(property_type)}
          </span>
        )}

        {status && (
          <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white shadow">
            {statusLabels[status] || formatLabel(status)}
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <button
        type="button"
        onClick={() => setIsFavorite((previous) => !previous)}
        aria-label="Toggle favorite"
        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-black/50"
      >
        {isFavorite ? (
          <FaHeart size={23} className="text-red-500" />
        ) : (
          <FaRegHeart size={24} />
        )}
      </button>
    </div>
  );
}

export default PropertyCardImage;