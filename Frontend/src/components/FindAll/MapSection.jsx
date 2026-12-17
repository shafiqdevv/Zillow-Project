
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

const afghanistanBounds = [
  [29.3, 60.5],
  [38.5, 74.9],
];

const defaultCenter = [34.5553, 69.2075];

// Custom price marker
const createPriceIcon = (price) =>
  L.divIcon({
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
        $${Number(price).toLocaleString()}
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [40, 30],
  });

// Handle map clicks in selection mode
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

function MapSection({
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

  const center = selectedPosition || defaultCenter;

  return (
    <div className="h-full min-h-0 w-full overflow-hidden z-1">
      <MapContainer
        center={center}
        zoom={selectedPosition ? 14 : 12}
        scrollWheelZoom={true}
        className="h-full w-full"
        maxBounds={afghanistanBounds}
        maxBoundsViscosity={1.0}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Admin: Select property location */}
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

        {/* Public: Show property locations */}
        {mode === "display" &&
          properties.map((property) => {
            if (
              property.latitude == null ||
              property.longitude == null
            ) {
              return null;
            }

            return (
              <Marker
                key={property.id}
                position={[
                  Number(property.latitude),
                  Number(property.longitude),
                ]}
                icon={createPriceIcon(property.price)}
              >
                <Popup>
                  <strong>${Number(property.price).toLocaleString()}</strong>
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

export default MapSection;
