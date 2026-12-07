
import { useState } from "react";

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
    has_garage: initialData.has_garage ?? false,
    has_swimming_pool: initialData.has_swimming_pool ?? false,
    property_type: initialData.property_type ?? "house",
    status: initialData.status ?? "for_sale",
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData(function (previousData) {
      return {
        ...previousData,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }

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
    });
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl space-y-5 rounded-xl bg-white p-6 shadow-sm"
    >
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
          <label className="mb-2 block text-sm font-medium">Property Type</label>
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
          <label className="mb-2 block text-sm font-medium">Garage Spaces</label>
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

      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            name="has_garage"
            checked={formData.has_garage}
            onChange={handleChange}
          />
          Has Garage
        </label>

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

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={function () {
            window.history.back();
          }}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default PropertyForm;
