function PropertyTags({
  availableTags,
  selectedTags,
  handleTagChange,
  tagsLoading,
  tagsError,
}) {
  return (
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
        <p className="text-sm text-gray-500">
          Loading tags...
        </p>
      ) : tagsError ? (
        <p className="text-sm text-red-600">
          {tagsError}
        </p>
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
  );
}

export default PropertyTags;