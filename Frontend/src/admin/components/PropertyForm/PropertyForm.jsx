import PropertyInformation from "./PropertyInformation";
import PropertyLocation from "./PropertyLocation";
import PropertyTags from "./PropertyTags";
import PropertyImages from "./PropertyImages";

import usePropertyForm from "./hooks/usePropertyForm";

function PropertyForm({
  onSubmit,
  submitText = "Save Property",
  initialData = {},
}) {
  const {
    formData,
    setFormData,
    images,
    availableTags,
    selectedTags,
    tagsLoading,
    tagsError,
    handleChange,
    handleTagChange,
    handleImageChange,
    addImageField,
    removeImageField,
    handleSubmit,
  } = usePropertyForm(initialData, onSubmit);

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl space-y-5 rounded-xl bg-white p-6 shadow-sm"
    >
      {/* Property Information */}
      <PropertyInformation
        formData={formData}
        handleChange={handleChange}
        inputClass={inputClass}
      />

      {/* Property Location */}
      <PropertyLocation
        formData={formData}
        setFormData={setFormData}
      />

      {/* Property Tags */}
      <PropertyTags
        availableTags={availableTags}
        selectedTags={selectedTags}
        handleTagChange={handleTagChange}
        tagsLoading={tagsLoading}
        tagsError={tagsError}
      />

      {/* Property Images */}
      <PropertyImages
        images={images}
        handleImageChange={handleImageChange}
        addImageField={addImageField}
        removeImageField={removeImageField}
        inputClass={inputClass}
      />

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