
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

const AFGHANISTAN_BOUNDS = [
  [29.3, 60.5],
  [38.5, 74.9],
];

const DEFAULT_CENTER = [34.5553, 69.2075];

function createPriceIcon(price) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        background: #dc2626;
        color: white;
        padding: 4px;
        border-radius: 10px;
        font-weight: bold;
        font-size: 12px;
        white-space: nowrap;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      ">
        $${Number(price).toLocaleString("en-US")}
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [40, 30],
  });
}

function LocationSelector({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect?.({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

function PropertyMap({
  mode = "display",
  latitude,
  longitude,
  onLocationSelect,
  properties = [],
}) {
  const hasSelectedLocation =
    latitude !== "" &&
    longitude !== "" &&
    latitude != null &&
    longitude != null;

  const selectedPosition = hasSelectedLocation
    ? [Number(latitude), Number(longitude)]
    : null;

  const center = selectedPosition || DEFAULT_CENTER;

  return (
    <div className="z-1 h-full min-h-0 w-full overflow-hidden">
      <MapContainer
        center={center}
        zoom={selectedPosition ? 14 : 12}
        scrollWheelZoom
        className="h-full w-full"
        maxBounds={AFGHANISTAN_BOUNDS}
        maxBoundsViscosity={1}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mode === "select" && (
          <>
            <LocationSelector
              onLocationSelect={onLocationSelect}
            />

            {selectedPosition && (
              <Marker position={selectedPosition}>
                <Popup>Selected Property Location</Popup>
              </Marker>
            )}
          </>
        )}

        {mode === "display" &&
          properties.map((property) => {
            if (
              property.latitude == null ||
              property.longitude == null
            ) {
              return null;
            }

            const position = [
              Number(property.latitude),
              Number(property.longitude),
            ];

            return (
              <Marker
                key={property.id}
                position={position}
                icon={createPriceIcon(property.price)}
              >
                <Popup>
                  <strong>
                    ${Number(property.price).toLocaleString("en-US")}
                  </strong>
                  <br />
                  {property.address}
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>
    </div>
  );
}

export default PropertyMap;