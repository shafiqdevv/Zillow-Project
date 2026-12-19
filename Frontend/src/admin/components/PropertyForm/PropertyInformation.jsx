function PropertyInformation({ formData, handleChange, inputClass }) {
  return (
    <>
      {/* Address */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Address
        </label>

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
        <label className="mb-2 block text-sm font-medium">
          ZIP Code
        </label>

        <input
          name="zip_code"
          value={formData.zip_code}
          onChange={handleChange}
          className={inputClass}
          placeholder="1001"
          required
        />
      </div>

      {/* Property Details */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Price
          </label>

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
          <label className="mb-2 block text-sm font-medium">
            Discount (%)
          </label>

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
          <label className="mb-2 block text-sm font-medium">
            Status
          </label>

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
          <label className="mb-2 block text-sm font-medium">
            Bedrooms
          </label>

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
          <label className="mb-2 block text-sm font-medium">
            Bathrooms
          </label>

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
          <label className="mb-2 block text-sm font-medium">
            Area (sq ft)
          </label>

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
    </>
  );
}

export default PropertyInformation;