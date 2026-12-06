
import { useState } from "react";

function PropertyForm({ onSubmit, submitText = "Save Property", initialData = {} }) {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    location: initialData.location || "",
    price: initialData.price || "",
    property_type: initialData.property_type || "For Sale",
    bedrooms: initialData.bedrooms || "",
    bathrooms: initialData.bathrooms || "",
    area: initialData.area || "",
    description: initialData.description || "",
    image: initialData.image || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl rounded-xl bg-white p-6 shadow-sm space-y-5"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">Property Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={inputClass}
          placeholder="Modern family house"
          required
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          className={inputClass}
          placeholder="Kabul, Afghanistan"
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
            placeholder="150000"
            min="0"
            required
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
            <option>For Sale</option>
            <option>For Rent</option>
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
            placeholder="1800"
            min="0"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="5"
          className={inputClass}
          placeholder="Describe the property..."
        />
      </div>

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
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default PropertyForm;
