import PropertyMap from "../../../components/common/PropertyMap";

function PropertyLocation({ formData, setFormData }) {
  const hasLocation =
    formData.latitude !== null &&
    formData.longitude !== null;

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-semibold text-gray-800">
          Property Location
        </label>

        <p className="mt-1 text-sm text-gray-500">
          Click on the map to select the property's exact location.
        </p>
      </div>

      <div className="h-[400px] w-full overflow-hidden rounded-xl">
        <PropertyMap
          mode="select"
          latitude={formData.latitude}
          longitude={formData.longitude}
          onLocationSelect={({ latitude, longitude }) => {
            setFormData((previousData) => ({
              ...previousData,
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
            <p className="font-medium text-gray-800">
              {formData.latitude}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Longitude</p>
            <p className="font-medium text-gray-800">
              {formData.longitude}
            </p>
          </div>
        </div>
      ) : (
        <p className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
          No location selected. Click on the map to choose a location.
        </p>
      )}
    </div>
  );
}

export default PropertyLocation;