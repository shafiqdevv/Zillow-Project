
function PropertyImages({
  images,
  handleImageChange,
  addImageField,
  removeImageField,
  inputClass,
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium">
          Property Images
        </label>

        <p className="mt-1 text-sm text-gray-500">
          Add one or more image URLs.
        </p>
      </div>

      {images.map((image, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="url"
            value={image}
            onChange={(e) =>
              handleImageChange(index, e.target.value)
            }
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
  );
}

export default PropertyImages;