import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import MapSection from "../../Component/FindAll/MapSection";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { getTags } from "../../services/tagService";

const afghanistanBounds = [
  [29.3, 60.5],
  [38.5, 74.9],
];

const defaultCenter = [34.5553, 69.2075];

// Custom red location marker
const redMarkerIcon = L.divIcon({
  className: "custom-red-marker",
  html: `
    <div style="
      width: 22px;
      height: 22px;
      background: #dc2626;
      border: 3px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 2px 6px rgba(0,0,0,0.35);
    "></div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 22],
});

// Detect map clicks
function LocationSelector({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

function PropertyForm({
  onSubmit,
  submitText = "Save Property",
  initialData = {},
}) {
  const [formData, setFormData] = useState({
    price: initialData.price ?? "",
    discount: initialData.discount ?? 0,
    address: initialData.address ?? "",
    zip_code: initialData.zip_code ?? "",
    bedrooms: initialData.bedrooms ?? 0,
    bathrooms: initialData.bathrooms ?? 0,
    area: initialData.area ?? "",
    garage_spaces: initialData.garage_spaces ?? 0,
    has_swimming_pool: initialData.has_swimming_pool ?? false,
    property_type: initialData.property_type ?? "house",
    status: initialData.status ?? "for_sale",
    latitude: initialData.latitude ?? null,
    longitude: initialData.longitude ?? null,
  });

  const [images, setImages] = useState(
    initialData.images?.length
      ? initialData.images.map((item) => item.image)
      : [""],
  );

  // Tags
  const [availableTags, setAvailableTags] = useState([]);

  const [selectedTags, setSelectedTags] = useState(
    initialData.tag_details?.map((tag) => tag.id) ??
      initialData.tags?.map((tag) =>
        typeof tag === "object" ? tag.id : tag,
      ) ??
      [],
  );

  const [tagsLoading, setTagsLoading] = useState(true);
  const [tagsError, setTagsError] = useState("");

  // Fetch Tags
  useEffect(() => {
    async function fetchTags() {
      try {
        setTagsLoading(true);
        setTagsError("");

        const data = await getTags();

        setAvailableTags(Array.isArray(data) ? data : (data.results ?? []));
      } catch (error) {
        console.error("Error fetching tags:", error);
        setTagsError("Failed to load tags.");
      } finally {
        setTagsLoading(false);
      }
    }

    fetchTags();
  }, []);

  // Form Changes
  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // Map Location Changes
  function handleLocationSelect(latitude, longitude) {
    setFormData((previousData) => ({
      ...previousData,
      latitude: Number(latitude.toFixed(6)),
      longitude: Number(longitude.toFixed(6)),
    }));
  }

  // Tag Selection
  function handleTagChange(tagId) {
    setSelectedTags((previousTags) =>
      previousTags.includes(tagId)
        ? previousTags.filter((id) => id !== tagId)
        : [...previousTags, tagId],
    );
  }

  // Image Changes
  function handleImageChange(index, value) {
    setImages((previousImages) =>
      previousImages.map((image, i) => (i === index ? value : image)),
    );
  }

  function addImageField() {
    setImages((previousImages) => [...previousImages, ""]);
  }

  function removeImageField(index) {
    setImages((previousImages) => previousImages.filter((_, i) => i !== index));
  }

  // Submit Form
  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      area: Number(formData.area),
      garage_spaces: Number(formData.garage_spaces),

      latitude: formData.latitude === null ? null : Number(formData.latitude),

      longitude:
        formData.longitude === null ? null : Number(formData.longitude),

      tags: selectedTags,

      images: images
        .filter((image) => image.trim() !== "")
        .map((image) => ({
          image: image.trim(),
        })),
    });
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const hasLocation = formData.latitude !== null && formData.longitude !== null;

  const mapCenter = hasLocation
    ? [Number(formData.latitude), Number(formData.longitude)]
    : defaultCenter;

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl space-y-5 rounded-xl bg-white p-6 shadow-sm"
    >
      {/* Address */}
      <div>
        <label className="mb-2 block text-sm font-medium">Address</label>

        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          className={inputClass}
          placeholder="Street address"
          required
        />
      </div>

      {/* ZIP Code */}
      <div>
        <label className="mb-2 block text-sm font-medium">ZIP Code</label>

        <input
          name="zip_code"
          value={formData.zip_code}
          onChange={handleChange}
          className={inputClass}
          placeholder="1001"
          required
        />
      </div>

      {/* Property Location */}
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-gray-800">
            Property Location
          </label>

          <p className="mt-1 text-sm text-gray-500">
            Click on the map to select the property's exact location.
          </p>
        </div>

        <div className="h-[400px] w-full rounded-xl overflow-hidden">
          <MapSection
            mode="select"
            latitude={formData.latitude}
            longitude={formData.longitude}
            onLocationSelect={({ latitude, longitude }) => {
              setFormData((prev) => ({
                ...prev,
                latitude,
                longitude,
              }));
            }}
          />
        </div>

        {hasLocation ? (
          <div className="grid grid-cols-1 gap-3 rounded-lg bg-green-50 p-4 md:grid-cols-2">
            <div>
              <p className="text-xs text-gray-500">Latitude</p>
              <p className="font-medium text-gray-800">{formData.latitude}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Longitude</p>
              <p className="font-medium text-gray-800">{formData.longitude}</p>
            </div>
          </div>
        ) : (
          <p className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
            No location selected. Click on the map to choose a location.
          </p>
        )}
      </div>

      {/* Property Details */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Price</label>

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={inputClass}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Discount (%)</label>

          <input
            type="number"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
            className={inputClass}
            min="0"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Property Type
          </label>

          <select
            name="property_type"
            value={formData.property_type}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="condo">Condo</option>
            <option value="townhouse">Townhouse</option>
            <option value="land">Land</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="for_sale">For Sale</option>
            <option value="for_rent">For Rent</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Bedrooms</label>

          <input
            type="number"
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            className={inputClass}
            min="0"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Bathrooms</label>

          <input
            type="number"
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            className={inputClass}
            min="0"
            step="0.5"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Area (sq ft)</label>

          <input
            type="number"
            name="area"
            value={formData.area}
            onChange={handleChange}
            className={inputClass}
            min="1"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Garage Spaces
          </label>

          <input
            type="number"
            name="garage_spaces"
            value={formData.garage_spaces}
            onChange={handleChange}
            className={inputClass}
            min="0"
          />
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            name="has_swimming_pool"
            checked={formData.has_swimming_pool}
            onChange={handleChange}
          />
          Has Swimming Pool
        </label>
      </div>

      {/* Property Tags */}
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-gray-800">
            Property Tags
          </label>

          <p className="mt-1 text-sm text-gray-500">
            Select one or more tags for this property.
          </p>
        </div>

        {tagsLoading ? (
          <p className="text-sm text-gray-500">Loading tags...</p>
        ) : tagsError ? (
          <p className="text-sm text-red-600">{tagsError}</p>
        ) : availableTags.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            No tags available. Please create tags first.
          </p>
        ) : (
          <div className="flex flex-wrap gap-3 rounded-lg border border-gray-200 p-4">
            {availableTags.map((tag) => (
              <label
                key={tag.id}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm transition ${
                  selectedTags.includes(tag.id)
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag.id)}
                  onChange={() => handleTagChange(tag.id)}
                  className="accent-blue-600"
                />

                {tag.name}
              </label>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-500">
          {selectedTags.length} tag(s) selected
        </p>
      </div>

      {/* Property Images */}
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium">Property Images</label>

          <p className="mt-1 text-sm text-gray-500">
            Add one or more image URLs.
          </p>
        </div>

        {images.map((image, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="url"
              value={image}
              onChange={(e) => handleImageChange(index, e.target.value)}
              className={inputClass}
              placeholder="https://example.com/property-image.jpg"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => removeImageField(index)}
                className="rounded-lg bg-red-50 px-3 py-2.5 text-red-600 hover:bg-red-100"
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addImageField}
          className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          + Add Another Image
        </button>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={tagsLoading}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default PropertyForm;
